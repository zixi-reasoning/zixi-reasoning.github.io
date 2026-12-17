<script setup>
import DefaultTheme from 'vitepress/theme'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <footer class="lp-footer">
        <div class="lp-footer-inner">
          <img class="lp-footer-star" src="/star.svg" alt="" width="20" height="20" />
          <p class="lp-footer-name">LIT PRESS</p>
          <p class="lp-footer-address">Chapel Hill, Orange County, North Carolina</p>
          <p class="lp-footer-copy">
            © 2026 LIT PRESS · Melencolia I, Albrecht Dürer, 1514 · The Metropolitan Museum of
            Art (public domain)
          </p>
        </div>
      </footer>
    </template>
  </Layout>
</template>
