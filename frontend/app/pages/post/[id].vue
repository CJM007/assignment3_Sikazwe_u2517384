<script setup>
const route = useRoute();

const { data: response } = await useFetch(
  `http://localhost:1337/api/blog-posts/${route.params.id}?populate=*`,
);

const post = computed(() => response.value?.data);
</script>

<template>
  <div class="max-w-3xl mx-auto py-10 px-4">
    <NuxtLink
      to="/"
      class="text-blue-600 mb-8 inline-block font-medium hover:underline"
    >
      ← Back to all posts
    </NuxtLink>

    <div v-if="post">
      <header class="mb-10">
        <h1 class="text-5xl font-black mb-6 leading-tight text-gray-900">
          {{ post.title }}
        </h1>

        <div
          class="flex items-center gap-4 text-gray-500 border-b border-gray-100 pb-8"
        >
          <span
            class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            {{ post.category?.name || "Dev Ops" }}
          </span>
          <span class="text-sm">
            By
            <strong class="text-gray-900">{{
              post.author?.name || "Jane Doe"
            }}</strong>
          </span>
        </div>
      </header>

      <article class="text-lg text-gray-800 leading-relaxed space-y-6">
        <template v-if="Array.isArray(post.content)">
          <div v-for="(block, index) in post.content" :key="index">
            <p v-if="block.type === 'paragraph'" class="mb-4">
              <span v-for="(child, cIndex) in block.children" :key="cIndex">
                {{ child.text }}
              </span>
            </p>

            <h2
              v-else-if="block.type === 'heading'"
              class="text-2xl font-bold mt-8 mb-4"
            >
              <span v-for="child in block.children">{{ child.text }}</span>
            </h2>
          </div>
        </template>

        <p v-else class="whitespace-pre-wrap">
          {{ post.content }}
        </p>
      </article>
    </div>

    <div v-else class="text-center py-20">
      <p class="animate-pulse text-gray-400 text-lg">Loading article...</p>
    </div>
  </div>
</template>
