<script setup>
import { BOOKS } from '../../books.mjs'
</script>

<template>
  <div class="lp-grid">
    <article v-for="book in BOOKS" :key="book.slug" class="lp-card">
      <a class="lp-card-cover" :href="`/books/${book.slug}`" :aria-label="book.title">
        <img :src="book.cover" :alt="book.coverAlt" loading="lazy" />
      </a>
      <div class="lp-card-body">
        <p class="lp-card-cat">{{ book.category }}</p>
        <h3 class="lp-card-title">
          <a :href="`/books/${book.slug}`">{{ book.title }}</a>
        </h3>
        <p class="lp-card-sub">{{ book.subtitle }}</p>
        <p class="lp-card-author">{{ book.author }}</p>
        <p class="lp-card-format">{{ book.format }}</p>
        <div class="lp-card-actions">
          <a
            v-if="book.leanpub"
            class="lp-btn lp-btn-sm"
            :href="book.leanpub"
            target="_blank"
            rel="noopener"
            >Read on Leanpub <span aria-hidden="true">↗</span></a
          >
          <a class="lp-more" :href="`/books/${book.slug}`"
            >Details <span aria-hidden="true">→</span></a
          >
        </div>
      </div>
    </article>
  </div>
</template>
