<script lang="ts" setup>
import Booklist from '../../src/components/booklist.vue'
</script>

<template id="TableView">
  <Suspense>
    <Booklist />

    <template #fallback>
      <ul>
        loading books
      </ul>
    </template>
  </Suspense>
</template>
