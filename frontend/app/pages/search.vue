<script setup>
const searchQuery = ref("");
const results = ref([]);

const handleSearch = async () => {
  if (!searchQuery.value.trim()) return;
  const { data } = await $fetch(
    `http://localhost:1337/api/blog-posts?filters[$or][0][title][$contains]=${searchQuery.value}&filters[$or][1][author][name][$contains]=${searchQuery.value}&populate=*`,
  );
  results.value = data;
};
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">Search</h1>
    <div class="flex gap-2 mb-8">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search title or author..."
        class="flex-1 p-3 border rounded-lg"
        @keyup.enter="handleSearch"
      />
      <button
        @click="handleSearch"
        class="bg-blue-600 text-white px-6 rounded-lg font-bold"
      >
        Search
      </button>
    </div>

    <div v-if="results.length > 0" class="space-y-4">
      <div
        v-for="post in results"
        :key="post.id"
        class="p-4 bg-white border rounded-xl"
      >
        <h3 class="font-bold">{{ post.title || post.attributes?.title }}</h3>
        <NuxtLink :to="`/post/${post.id}`" class="text-blue-500 text-sm"
          >View Post</NuxtLink
        >
      </div>
    </div>
  </div>
</template>
