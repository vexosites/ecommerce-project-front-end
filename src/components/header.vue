<template>
  <header class="w-full h-[10vh] flex justify-center items-center bg-gray-500">
    <ul class="flex flex-row gap-10 m-0 p-0 list-none justify-center">
      <li v-for="category in $props.categories" :key="category.id">
        {{ category }}
      </li>
    </ul>
  </header>
</template>

<script>
export default {
  props: ["categories"]
};
</script>
