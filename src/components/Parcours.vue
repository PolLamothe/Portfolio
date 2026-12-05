<template>
    <div id="studyExperiences" data-aos="fade-left">
        <h1>
            <span>{{ props.language == 'French' ? 'Études' : 'Education'}}</span>
            <span class="slash"> / </span>
            <span class="break"></span>
            <span>{{ props.language == 'French' ? 'Expériences' : 'Experiences'}}</span>
        </h1>
        <Formation :language="props.language"></Formation>
        <Experience :language="props.language"></Experience>
        <div id="circle5" class="circle" ></div>
    </div>
</template>

<script setup>
import Formation from './Formation.vue';
import Experience from './Experience.vue';

const props = defineProps(["language"]);

</script>

<style scoped>
    #circle5{
        height: 100vh;
        width: 100vh;
        z-index: -1;
        background: radial-gradient(62.94% 62.94% at 18.75% 47.07%, rgba(255, 82, 111, 0.5) 0%, rgba(255, 82, 111, 0) 100%);
        top: 50%;
        left: 10vw;
        rotate: 30deg;
        animation: float 6s ease-in-out infinite;
    }
    @keyframes float {
        0% { transform: translateY(0px) rotate(30deg); }
        50% { transform: translateY(-20px) rotate(35deg); }
        100% { transform: translateY(0px) rotate(30deg); }
    }
    .circle{
        position: absolute;
        border-radius: 50%;
        display: inline-block;
        background : linear-gradient(#FFE2AA,rgba(255,255,255,0));
    }
    h1{
        color: #FFE2AA;
        font-family: "Climate Crisis", sans-serif;
        text-align: center;
        font-size: 40px;
        margin: 0 0 1vw 0;
    }
    #studyExperiences{
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
        padding: 3vw;
        background: rgba(0,0,0,.4);
        width: 78vw;
        border-radius: 2vw;
        margin: 10vw auto 0 auto;
        gap: 2.5vw;
        box-sizing: border-box;
    }
    .slash {
        display: inline;
    }
    .break {
        display: none;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        #studyExperiences{
            flex-direction: column;
            align-items: center;
            width: 100vw;
            padding: 5vw 0 10vw 0;
            height: fit-content;
            border-radius: 0px;
            gap: 6vw;
        }
        h1{
            font-size: 30px;
            width: 100%;
            text-align: center;
            margin-bottom: 0;
        }
        .slash {
            display: none;
        }
        .break {
            display: block;
        }
    }
</style>