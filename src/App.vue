<template>
    <Header :currentSection="currentSection" :language="languageValue" @changeLanguage="(l) => languageValue = l"></Header>
    <div ref="landingSection">
        <Landing :language="languageValue"></Landing>
    </div>
    <div ref="parcoursSection">
        <Parcours :language="languageValue"></Parcours>
    </div>
    <div ref="competencesSection">
        <Compétences :language="languageValue"></Compétences>
    </div>
    <div ref="projectsSection">
        <Projects :language="languageValue"></Projects>
    </div>
    <BeyondCode :language="languageValue"></BeyondCode>
    <Contact :language="languageValue"></Contact>
    <ScrollPipeline :language="languageValue"></ScrollPipeline>
</template>

<script setup>
    import { ref, watch, onMounted, onUnmounted } from "vue"

    import Header from "./components/Header.vue"
    import Landing from "./components/Landing.vue"
    import Parcours from "./components/Parcours.vue"
    import Compétences from "./components/Compétences.vue"
    import Projects from "./components/Projects.vue"
    import BeyondCode from "./components/BeyondCode.vue"
    import Contact from "./components/Contact.vue"
    import ScrollPipeline from "./components/ScrollPipeline.vue"

    const languageValue = ref("French")

    watch(languageValue, (lang) => {
        document.documentElement.lang = lang === 'English' ? 'en' : 'fr';
    }, { immediate: true });

    const currentSection = ref('accueil');
    const landingSection = ref(null);
    const parcoursSection = ref(null);
    const competencesSection = ref(null);
    const projectsSection = ref(null);

    const orderedSections = [
        { id: 'accueil', elRef: landingSection },
        { id: 'studyExperiences', elRef: parcoursSection },
        { id: 'compétences', elRef: competencesSection },
        { id: 'projects', elRef: projectsSection }
    ];

    const handleScroll = () => {
        const scrollPosition = window.scrollY + window.innerHeight * 0.42;
        let activeId = orderedSections[0].id;
        for (const section of orderedSections) {
            const el = section.elRef.value;
            if (el && scrollPosition >= el.offsetTop) {
                activeId = section.id;
            }
        }
        currentSection.value = activeId;
    };

    onMounted(() => {
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
    });

    onUnmounted(() => {
        window.removeEventListener('scroll', handleScroll);
    });
</script>

<style scoped>
</style>