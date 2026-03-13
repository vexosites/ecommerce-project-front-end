<template>
    <div class="min-h-screen w-full bg-[#0202]">
      <headerSkeleton v-if="HeaderStore.loading"/>
      <headerComponent v-else :categories="HeaderStore.categories"/>
    </div>
  </template>
  
  <script>
  import header from "../components/header.vue";
  import headerSkeleton from "../components/headerSkeleton.vue";
  import HeaderStore from "../stores/HeaderStore.js";
  
  export default {
    data() {
      return {
        HeaderStore
      };
    },
  
    components: {
      headerComponent: header,
      headerSkeleton
    },
  
    async mounted() {
      await this.HeaderStore.getCategories();
    }
  };
  </script>
  