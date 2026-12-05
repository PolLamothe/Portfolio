<template>
    <div id="contact">
        <div id="wrapper">
            <div v-for="element in data" :key="element[0]" class="localWrapper" @click="handleClick(element)">
            <img :src="'/'+element[1]" :style="element[2] ? 'filter : invert(100%)' : ''">
            <p>{{ element[0] }}</p>
            </div>
        </div>
        <p>{{props.language == 'French' ? 'Site Web Designé Par' : 'Website Designed By'}} <a href="https://theo-friant.framer.website/?utm_source=pol&utm_medium=work&utm_content=sitePol" target="_blank">Théo Friant</a></p>
    </div>
</template>

<script setup>
    const props = defineProps(["language"]);

    const data = [
        ["lamothepol@gmail.com","svg/mail.svg",true],
        ["Pol Lamothe","img/social/Linkedin.png",false,"https://www.linkedin.com/in/pol-lamothe/"]
    ]

    const handleClick = (element) => {
        if (element.length > 3) {
            window.open(element[3])
        }
    }
</script>

<style scoped>
    #contact{
        padding-top: 1vw;
        padding-bottom: 1vw;
        width: 100vw;
        background: rgba(0, 0, 0, .6);
        margin-top: 2vw;
    }
    .localWrapper{
        gap: .5vw;
    }
    img{
        width: 1vw;
    }
    p{
        color: white;
        width: max-content;
    }
    #wrapper{
        gap: 10vw;
    }
    #wrapper,#wrapper div{
        display: flex;
        flex-direction: row;
        align-items: center;
        width: fit-content;
        justify-content: center; 
    }
    #contact{
        align-items: center;
        justify-content: center;
        display: flex;
        flex-direction: column;
    }
    p{
        color: white;
    }
    a{
        text-decoration: none;
        color: white;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        #contact{
            padding: 24px 16px;
            box-sizing: border-box;
            margin-top: 32px;
        }
        #wrapper{
            display: flex;
            flex-direction: column;
            gap: 14px;
            margin-bottom: 16px;
            padding-top: 0;
        }
        .localWrapper{
            gap: 10px;
        }
        #wrapper img{
            width: 22px;
            height: 22px;
        }
        p{
            width: auto;
            text-align: center;
            font-size: 15px;
            margin: 4px 0;
        }
    }
</style>