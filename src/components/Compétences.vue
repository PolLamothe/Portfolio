<template>
    <div id="compétences">
         <h1>{{ title }}</h1>
        <div id="globalWrapper">
            <div v-for="categorie in Object.keys(skills)" class="globalWrapper" ref="categoryRefs">
                <div style="display: flex;flex-direction: row;align-items: center;gap: 1vw;">
                    <p class="categorieTitle">{{ translateCategory(categorie) }}</p>
                    <div class="titleDecoration"></div>
                </div>  
                <div class="categorieWrapper">
                    <div class="elementDecoration"></div>
                    <div class="elementsContainer">
                        <div v-for="(element, index) in skills[categorie]" :key="element" class="elementWrapper">
                            <img :src="'/img/tech/'+element+'.png'">
                            <p>{{ element }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div id="circle1"></div>
        </div>
    </div>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';

const props = defineProps(["language"]);

const translations = {
    French: {
        title: "Mes Compétences",
        categories: {
            "Langages": "Langages",
            "Backend": "Backend & DevOps",
            "Frontend": "Frontend",
            "Programmation": "Programmation"
        }
    },
    English: {
        title: "My Skills",
        categories: {
            "Langages": "Languages",
            "Backend": "Backend & DevOps",
            "Frontend": "Frontend",
            "Programmation": "Programming"
        }
    }
};

const title = computed(() => translations[props.language]?.title || translations["French"].title);

const translateCategory = (category) => {
    return translations[props.language]?.categories[category] || category;
};

const skills = {
    "Langages":["Java","Golang","Python","Kotlin","C","Javascript","SQL","PHP"],
    "Backend" : ["SpringBoot","NodeJS","Laravel","Docker","Kubernetes","MongoDB","Jenkins","Git"],
    "Frontend" : ["TypeScript","VueJS","React"],
    "Programmation" : ["MVC","Design Pattern","OOP","Numpy"]
};

const categoryRefs = ref([]);
const observers = [];

onMounted(() => {
    categoryRefs.value.forEach(el => {
        if (!el) return;
        
        const list = el.querySelector('.elementsContainer');
        if (!list) return;
        const children = Array.from(list.children);

        // Set initial state for animations
        children.forEach(child => {
            child.style.transition = 'none';
            child.style.opacity = 0;
            child.style.transform = 'translateX(-100px)';
        });

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    children.forEach((child, index) => {
                        const delay = index * 100;
                        setTimeout(() => {
                            child.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                            child.style.opacity = 1;
                            child.style.transform = 'translateX(0)';
                        }, delay);
                    });
                } else {
                    children.forEach(child => {
                        child.style.transition = 'none';
                        child.style.opacity = 0;
                        child.style.transform = 'translateX(-100px)';
                    });
                }
            });
        }, { threshold: 0.2 }); // Trigger when 20% of the element is visible

        observer.observe(el);
        observers.push(observer);
    });
});

onBeforeUnmount(() => {
    observers.forEach(observer => {
        if (observer) {
            observer.disconnect();
        }
    });
});
</script>

<style scoped>
    #circle1{
        position: absolute;
        border-radius: 50%;
        display: inline-block;
        background: radial-gradient(62.94% 62.94% at 18.75% 47.07%, rgba(255, 82, 111, 0.5) 0%, rgba(255, 82, 111, 0) 100%) /* warning: gradient uses a rotation that is not supported by CSS and may not behave as expected */;    
        width: 50vw;
        height: 50vw;
        top: 50%;
        transform: rotate(120deg);
        z-index: -1;
    }
    #globalWrapper{
        width: fit-content;
        margin-left: 50vw;
        transform: translateX(-50%);
    }
    .titleDecoration{
        width: 32px;
        height: 4px;
        background-color: #FFE2AA;
    }
    h1{
        color: #FFE2AA;
        font-family: "Climate Crisis", sans-serif;
        text-align: center;
        font-size: 40px;
    }
    .categorieTitle{
        font-size: 24px;
        color: #FFE2AA;
    }
    .elementWrapper img{
        width: 4vw;
        height: 4vw;
        object-fit: contain;
        background-color: white;
        padding: .5vw;
        border-radius: 50%;
    }
    .elementWrapper p{
        margin-bottom: 2vw;
    }
    .elementWrapper{
        color: white;
        text-align: center;
        backdrop-filter: blur(50px);
        background: rgba(0,0,0,.3);
        width: fit-content;
        border-radius: 4vw;
        padding: 10px;
        height: fit-content;
        display: flex;
        flex-direction: column;
        gap: 1vw;
        font-size: 20px;
        align-items: center;
    }
    .elementDecoration{
        background-color: #FF7C77;
        position: absolute;
        width: 105%;
        height: 50%;
        top: 25%;
        left: -2.5%;
        border-radius: 10vw;
    }
    .categorieWrapper{
        width: fit-content;
        position: relative;
    }
    .elementsContainer {
        display: flex;
        flex-direction: row;
        width: fit-content;
        gap: .5vw;
        position: relative;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        h1{
            font-size: 30px;
            margin-top: 32px;
        }
        #globalWrapper{
            width: 90vw;
            margin-left: 50%;
            transform: translateX(-50%);
        }
        .globalWrapper{
            align-items: stretch;
            display: flex;
            flex-direction: column;
            width: 100%;
            margin-bottom: 24px;
        }
        .categorieTitle{
            font-size: 20px;
            margin: 8px 0;
        }
        .categorieWrapper{
            margin-top: 12px;
            margin-bottom: 0;
            width: 100%;
        }
        .elementDecoration{
            display: none;
        }
        .elementsContainer{
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            width: 100%;
        }
        .elementWrapper{
            width: 100%;
            box-sizing: border-box;
            border-radius: 16px;
            padding: 14px 8px;
            gap: 8px;
            font-size: 13px;
            border: 1px solid rgba(255, 124, 119, 0.35);
        }
        .elementWrapper p{
            margin: 0;
            word-break: break-word;
        }
        .elementWrapper img{
            width: 38px;
            height: 38px;
            padding: 6px;
        }
    }
</style>