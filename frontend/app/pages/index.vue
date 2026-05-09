<script setup>
const selectedCategory = ref("");

// Fetch posts (with relations) and categories
const { data: posts } = await useFetch(
  "http://localhost:1337/api/blog-posts?populate=*"
);
const { data: categories } = await useFetch(
  "http://localhost:1337/api/categories"
);

const filteredPosts = computed(() => {
  if (!posts.value?.data) return [];
  if (!selectedCategory.value) return posts.value.data;

  return posts.value.data.filter((post) => {
    // Strapi v5 often flattens attributes, checking both paths for safety
    const postCat =
      post.category?.name || post.attributes?.category?.data?.attributes?.name;
    return postCat === selectedCategory.value;
  });
});
</script>

<template>
  <div class="py-10">
    <h1 class="text-4xl font-black mb-8">Latest Stories</h1>

    <div
      class="mb-10 p-4 bg-white rounded-xl shadow-sm border border-gray-100 inline-block"
    >
      <label class="font-bold text-gray-700 mr-3">Filter by Category:</label>
      <select
        v-model="selectedCategory"
        class="p-2 border border-gray-300 rounded-md bg-white outline-none"
      >
        <option value="">All Categories</option>
        <option
          v-for="cat in categories?.data"
          :key="cat.id"
          :value="cat.name || cat.attributes?.name"
        >
          {{ cat.name || cat.attributes?.name }}
        </option>
      </select>
    </div>

    <div v-if="filteredPosts.length > 0" class="grid gap-8 md:grid-cols-2">
      <div
        v-for="post in filteredPosts"
        :key="post.id"
        class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col"
      >
        <h2 class="text-2xl font-bold mb-2">
          {{ post.title || post.attributes?.title }}
        </h2>

        <p class="text-sm text-blue-600 font-semibold mb-4">
          By
          {{
            post.author?.name ||
            post.attributes?.author?.data?.attributes?.name ||
            "Chitambala Sikazwe"
          }}
        </p>

        <p class="text-gray-600 mb-6 flex-grow">
          {{
            post.snippet || post.attributes?.snippet || "No snippet provided."
          }}
        </p>

        <NuxtLink
          :to="`/post/${post.documentId}`"
          class="text-blue-600 font-bold hover:underline"
        >
          Read More →
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
