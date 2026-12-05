<template>
    <header>
        <img src="/img/logo_beige_avec_nom.png" id="logo" alt="Logo">
        <div id="headerWrapper">
            <div class="bubble" :style="bubbleStyle"></div>
            <a
                :href="'#' + idTable[button]"
                v-for="(button, index) in allButton[language]"
                :key="index"
                :ref="el => { if (el) linkElements[index] = el }"
                :class="{ active: currentSection == idTable[button] }"
                >{{ button }}</a>
        </div>
        <div class="mobileActions">
            <button id="ukButton" @click="language == 'French' ? language = 'English' : language = 'French'">
                <img :src="language == 'French' ? '/img/UK.png' : '/img/france.png'">
                <p>{{language == 'French' ? 'English' : 'Français'}}</p>
            </button>
            <button id="menuToggle" @click="mobileMenuOpen = !mobileMenuOpen" aria-label="Menu">
                <span :class="{ open: mobileMenuOpen }"></span>
                <span :class="{ open: mobileMenuOpen }"></span>
                <span :class="{ open: mobileMenuOpen }"></span>
            </button>
        </div>
        <div v-if="mobileMenuOpen" id="mobileMenu">
            <a
                :href="'#' + idTable[button]"
                v-for="(button, index) in allButton[language]"
                :key="'m-' + index"
                :class="{ active: currentSection == idTable[button] }"
                @click="mobileMenuOpen = false"
            >{{ button }}</a>
        </div>
    </header>
</template>

<script setup>
    import { ref, watch, onMounted, nextTick } from "vue";

    const props = defineProps(["currentSection","language"]);
    const emit = defineEmits(['changeLanguage']);
    const language = ref("French")
    const mobileMenuOpen = ref(false)

    watch(language, (newVal) => {
        emit('changeLanguage', newVal);
    })

    const allButton = {
        French: ["Accueil", "Études/Expériences", "Compétences", "Projets"],
        English: ["Home", "Education/Experiences", "Skills", "Projects"],
    };

    const idTable = {
        Accueil: "accueil",
        "Études/Expériences": "studyExperiences",
        "À propos de moi": "me",
        Compétences: "compétences",
        Projets: "projects",
        Home: "accueil",
        "Education/Experiences": "studyExperiences",
        Skills: "compétences",
        Projects: "projects",
    };

    const linkElements = ref([]);
    const bubbleStyle = ref({});

    const updateBubble = () => {
        nextTick(() => {
            const activeButton = linkElements.value.find(el => el.classList.contains('active'));
            if (activeButton) {
                bubbleStyle.value = {
                    left: `${activeButton.offsetLeft}px`,
                    width: `${activeButton.offsetWidth}px`,
                    height: `${activeButton.offsetHeight}px`,
                    opacity: 1,
                };
            }
        });
    };

    onMounted(updateBubble);
    watch(() => props.currentSection, updateBubble);
    watch(() => props.language, () => {
        linkElements.value = [];
        nextTick(updateBubble);
    });
</script>

<style scoped>
    #ukButton img{
        width: 1.5vw;
        height: 1.5vw;
        border-radius: 50%;
    }
    #logo{
        height: 5vw;
        margin-right: 2vw;
    }
    #ukButton p{
        color: white;
        margin: 0px;
        font-size: 20px;
    }
    #ukButton{
        display: flex;
        flex-direction: row;
        background: linear-gradient(to right, rgba(0,0,0,.3), rgba(255, 255, 255,.3))!important;
        background-clip: padding-box!important;
        border: solid 5px rgba(0, 0, 0, 0.3);
        border-radius: 2vw;
        align-items: center;
        gap: 1vw;
        padding-top: .25vw;
        padding-bottom: .25vw;
        padding-right: 1vw;
        margin-left: 2vw;
        backdrop-filter: blur(15px);
    }
    .bubble {
        position: absolute;
        background-color: rgba(255, 255, 255, 0.2);
        border-radius: 30px;
        transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        z-index: -1;
        opacity: 0;
    }
    #headerWrapper{
        background-color: rgba(0,0,0,.4);
        backdrop-filter: blur(15px);
        height: fit-content;
        border-radius: 40px;
        padding: 10px;
        gap : 1vw;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    header{
        display: flex;
        justify-content: center;
        align-items: center;
        position: sticky;
        margin-bottom: 2.5vh;
        top: 4vh;
        margin-left: 50%;
        transform: translateX(-50%);     
        z-index: 10;
    }

    a{
        color: lightgray;
        font-size: 20px;
        border-radius: 30px;
        padding: 10px;
        cursor: pointer;
        transition: color 1s;
        text-decoration: none;
        align-self: center;
        padding-left: 1.5vw;
        padding-right: 1.5vw;
        z-index: 1;
        padding-top: .5vw;
        padding-bottom: .5vw;
    }

    .mobileActions {
        display: flex;
        align-items: center;
    }
    #menuToggle {
        display: none;
    }
    #mobileMenu {
        display: none;
    }
    .active{
        color: white;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        header {
            width: 92vw;
            top: 14px;
            margin-bottom: 0;
            justify-content: space-between;
            padding: 8px 14px;
            background-color: rgba(0, 0, 0, .55);
            backdrop-filter: blur(15px);
            border-radius: 999px;
            box-sizing: border-box;
        }
        #headerWrapper{
            display: none;
        }
        #logo{
            height: 36px;
            margin-right: 0;
            display: block;
        }
        .mobileActions {
            gap: 10px;
        }
        #ukButton img{
            width: 22px;
            height: 22px;
            border-radius: 50%;
        }
        #ukButton p{
            font-size: 14px;
        }
        #ukButton{
            border-radius: 999px;
            border-width: 2px;
            gap: 6px;
            padding: 4px 10px 4px 5px;
            margin-left: 0;
        }
        #menuToggle {
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 5px;
            width: 36px;
            height: 36px;
            padding: 6px;
            background: rgba(255, 255, 255, 0.12);
            border: none;
            border-radius: 50%;
            align-items: center;
        }
        #menuToggle span {
            display: block;
            width: 18px;
            height: 2px;
            background-color: white;
            border-radius: 2px;
            transition: transform 0.25s ease, opacity 0.25s ease;
        }
        #menuToggle span.open:nth-child(1) {
            transform: translateY(7px) rotate(45deg);
        }
        #menuToggle span.open:nth-child(2) {
            opacity: 0;
        }
        #menuToggle span.open:nth-child(3) {
            transform: translateY(-7px) rotate(-45deg);
        }
        #mobileMenu {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: calc(100% + 10px);
            left: 0;
            width: 100%;
            background: rgba(15, 15, 20, 0.92);
            backdrop-filter: blur(18px);
            border-radius: 20px;
            padding: 12px;
            gap: 6px;
            box-sizing: border-box;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        }
        #mobileMenu a {
            font-size: 17px;
            padding: 10px 16px;
            border-radius: 12px;
            text-align: center;
            width: 100%;
            box-sizing: border-box;
        }
        #mobileMenu a.active {
            background: rgba(255, 140, 108, 0.25);
            color: #FFE2AA;
        }
    }
</style>