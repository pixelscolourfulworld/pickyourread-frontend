<!-- eslint-disable vue/multi-word-component-names -->
<script lang="ts" setup>
import { computed, defineComponent, h, ref } from 'vue'
import { getBooks } from './fetchBooks'
import { AgGridVue } from 'ag-grid-vue3'
import type { ColDef } from 'ag-grid-community'

const rowData = ref(await getBooks())

const BookCellRenderer = defineComponent({
  name: 'BookCellRenderer',
  props: { params: { type: Object, required: true } },
  setup(props) {
    const title = computed(() => (props.params as any).value ?? '')
    const cover = computed(() => (props.params as any).data?.coverS ?? '')
    return () =>
      h('div', { class: 'titleCell' }, [
        h('div', { class: 'cover' }, [h('img', { src: cover.value, alt: title.value })]),
        h('div', [h('div', title.value)]),
      ])
  },
})

const components = {
  bookCellRenderer: BookCellRenderer,
}

const colDefs = computed<ColDef[]>(() => [
  {
    field: 'title',
    headerName: 'Book',
    cellRenderer: 'agGroupCellRenderer',
    cellRendererParams: {
      innerRenderer: 'bookCellRenderer',
    },
    minWidth: 300,
  },
  {
    field: 'apiKey',
  },
])

const gridOptions = {
  loadingRows: true,
}
</script>

<template>
  <ag-grid-vue
    :columnDefs="colDefs"
    :rowData="rowData"
    :grid-options="gridOptions"
    :components="components"
    style="width: auto-fill; height: 650px"
  ></ag-grid-vue>
</template>
