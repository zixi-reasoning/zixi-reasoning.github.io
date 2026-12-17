<script setup>
import { computed } from 'vue'
import { BOOKS } from '../../books.mjs'

const props = defineProps({
  slug: { type: String, required: true }
})

const book = computed(() => BOOKS.find((item) => item.slug === props.slug))
</script>

<template>
  <div v-if="book" class="lp-page lp-bookpage">
    <div class="lp-wrap">
      <a class="lp-back" href="/books/">← Books</a>

      <div class="lp-book-hero">
        <figure class="lp-book-cover">
          <img :src="book.cover" :alt="book.coverAlt" />
        </figure>

        <div class="lp-book-info">
          <p class="lp-eyebrow">{{ book.category }}</p>
          <h1 class="lp-book-title">{{ book.title }}</h1>
          <p v-if="book.subtitle" class="lp-book-sub">{{ book.subtitle }}</p>
          <p class="lp-book-byline">{{ book.author }}</p>

          <p class="lp-book-blurb">{{ book.blurb }}</p>

          <p v-if="book.leanpub || book.links" class="lp-book-actions">
            <a
              v-if="book.leanpub"
              class="lp-btn"
              :href="book.leanpub"
              target="_blank"
              rel="noopener"
              >{{ book.leanpubLabel || 'Read on Leanpub' }} <span aria-hidden="true">↗</span></a
            >
            <a
              v-for="link in book.links || []"
              :key="link.url"
              class="lp-btn lp-btn-ghost"
              :href="link.url"
              target="_blank"
              rel="noopener"
              >{{ link.label }} <span aria-hidden="true">↗</span></a
            >
          </p>
          <p v-if="book.price" class="lp-book-price">{{ book.price }}</p>
          <p v-if="book.note" class="lp-book-note">{{ book.note }}</p>

          <dl class="lp-specs">
            <template v-for="row in book.specs" :key="row[0]">
              <dt>{{ row[0] }}</dt>
              <dd>{{ row[1] }}</dd>
            </template>
          </dl>
        </div>
      </div>

      <div v-if="book.description" class="lp-book-desc">
        <p v-for="(para, index) in book.description" :key="index">{{ para }}</p>
      </div>
    </div>
  </div>
</template>
