<template>
    <div id="activitiesWrapper">
        <div id="activitesDeco">

        </div>
        <template v-for="(card,index) in Object.keys(cards)" :id="'card'+card" class="card">
            <div class="card":id="'card'+card" :style="{'grid-column': isMobile ? 1 : index+1, 'grid-row': isMobile ? (index*5+1)+'/'+(index*5+5) : '1/6'}" data-aos="fade-up" :data-aos-delay="index * 200">

            </div>
            <img :src="'/svg/'+cards[card].icon+'.svg'" :style="[{'grid-column': isMobile ? 1 : index+1, 'grid-row': isMobile ? index*5+2 : '1'}, cards[card].style]" data-aos="fade-up" :data-aos-delay="index * 200">
            <div class="activitesNameWrapper" :style="{'grid-column': isMobile ? 1 : index+1, 'grid-row': isMobile ? index*5+3 : '2'}" data-aos="fade-up" :data-aos-delay="index * 200">
                <div class="activitesNameDeco"></div>
                <p class="activitesName">{{ cards[card].name }}</p>
                <div class="activitesNameDeco"></div>
            </div>
            <p class="activitiesPresentation" :style="{'grid-column': isMobile ? 1 : index+1,'grid-row': isMobile ? index*5+4 : '3'}" data-aos="fade-up" :data-aos-delay="index * 200">{{ cards[card].presentation }}</p>
            <div v-if="isMobile" class="mobile-spacer" :style="{'grid-row': (index*5+5), 'grid-column': 1}"></div>
        </template>
    </div>
</template>

<script setup>
    import { ref, computed, onMounted, onUnmounted } from "vue"

    const props = defineProps(["language"]);

    const isMobile = ref(window.innerWidth <= 700);

    const checkWidth = () => {
        isMobile.value = window.innerWidth <= 700;
    };

    onMounted(() => {
        window.addEventListener('resize', checkWidth);
    });

    onUnmounted(() => {
        window.removeEventListener('resize', checkWidth);
    });

    const content = {
        English: {
            "1": {
                name: "Developer",
                presentation: "I create modern and efficient applications, exploring different technologies to turn ideas into useful and polished solutions."
            },
            "2": {
                name: "Student",
                presentation: "As an engineering student, I am developing a rigorous approach to computer science and learning to design reliable and innovative solutions."
            },
            "3": {
                name: "Artificial Intelligence",
                presentation: "Passionate about AI, I experiment with models, neural networks, and computer vision projects to understand and create intelligent systems."
            }
        },
        French: {
            "1": {
                name: "Développeur",
                presentation: "Je crée des applications modernes et efficaces, en explorant différentes technologies pour transformer des idées en solutions utiles et soignées."
            },
            "2": {
                name: "Étudiant",
                presentation: "Étudiant en cycle ingénieur, je développe une approche rigoureuse de l’informatique et j’apprends à concevoir des solutions fiables et innovantes."
            },
            "3": {
                name: "Intelligence Artificielle",
                presentation: "Passionné d’IA, j’expérimente avec des modèles, réseaux de neurones et projets de vision pour comprendre et créer des systèmes intelligents."
            }
        }
    }

    const cards = computed(() => {
        const lang = props.language && content[props.language] ? props.language : "English";
        const texts = content[lang];
        return {
            "1":{
                icon : "developer",
                name : texts["1"].name,
                presentation : texts["1"].presentation
            },
            "2":{
                icon : "diploma",
                style : {"filter" : "invert(100%)"},
                name : texts["2"].name,
                presentation : texts["2"].presentation
            },
            "3":{
                icon : "data_dashboard",
                style : {"filter" : "invert(100%)"},
                name : texts["3"].name,
                presentation : texts["3"].presentation
            }
        }
    })
</script>

<style scoped>
    #activitiesWrapper img{
        grid-row: 1;
        width: 3vw;
    }
    #activitesDeco{
        background-color: rgba(20,20,20,.5);
        backdrop-filter: blur(15px);
        width: 110%;;
        position: absolute;
        z-index: 0;
        top: 0;
        bottom: 0;
        border-radius: 25px;
        grid-row: 3/4;
    }
    .activitiesPresentation{
        color: white;
        z-index: 2;
        margin-top: 2vh;
        text-align: justify;
        grid-row: 3;
        width: 90%;
    }
    .activitesNameWrapper{
        display: flex;
        align-items: center;
        gap: .5vw;
        grid-row: 2;
        width: max-content;
    }
    .activitesNameDeco{
        width: 1.5vw;
        height: 3px;
        background: rgba(0,0,0,.5);
    }
    .activitesName{
        font-family: "Climate Crisis", sans-serif;
        color: rgba(0,0,0,.5);
        margin: 0px;
    }
    .imgWrapper{
        width: 1.3vw;
        height: 1.3vw;
        border-radius: 50%;
        background: rgba(0,0,0,.5);
        padding: .3vw;
        margin-top: 2vh;
    }
    #activitiesWrapper{
        margin-left: 50%;
        transform: translateX(-50%);
        width: max-content;
        display: grid;  
        gap: 1vw;
        margin-top: 5vw;
        position: relative;
        height: fit-content;
        place-items: center;
        grid-template-columns: repeat(3, minmax(0, 25vw));
    }
    .card{
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-bottom: 1vh;
        border-radius: 1vw;
        grid-row: 1/6;
        grid-column: 1;
        height: 100%;
        width: 100%;
        z-index: -1;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        position: relative;
        overflow: hidden;
    }
    .card:hover {
        transform: translateY(-10px);
        box-shadow: 0 10px 20px rgba(0,0,0,0.2);
    }
    .card::after {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 50%;
        height: 100%;
        background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
        transform: skewX(-25deg);
        transition: none;
    }
    .card:hover::after {
        left: 150%;
        transition: left 0.7s ease-in-out;
    }
    #card3{
        background-color: #FF6E7B;
    }
    #card2{
        background-color: #FF7C77;
    }
    #card1{
        background: rgba(255, 140, 108, 0.75);
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        #activitiesWrapper{
            grid-template-columns: 1fr;
            width: 90vw;
            margin-top: 32px;
            gap: 0;
        }
        .card{
            padding: 0;
            border-radius: 20px;
            width: 100%;
            box-sizing: border-box;
        }
        .activitiesPresentation{
            width: 100%;
            padding: 0 20px 22px 20px;
            box-sizing: border-box;
            margin-top: 12px;
            font-size: 15px;
            line-height: 1.5;
        }
        .activitesNameWrapper{
            margin-top: 10px;
            gap: 8px;
        }
        .activitesName{
            font-size: 16px;
        }
        .activitesNameDeco{
            width: 16px;
        }
        #activitesDeco{
            display: none;
        }
        #activitiesWrapper img{
            width: 36px;
            margin-top: 20px;
        }
        .mobile-spacer{
            height: 16px;
        }
    }
</style>