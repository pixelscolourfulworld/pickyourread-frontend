<script setup lang="ts">
const post_link: string = import.meta.env.VITE_API_BASE + '/db/new/book'
</script>

<template id="NewBookForm">
  <div id="form-container">
    <div id="form">
      <Vueform :endpoint="post_link" method="post">
        <TextElement id="textfield" name="title" placeholder="Title" rules="required" />
        <TextElement
          id="textfield"
          name="authors"
          placeholder="Name, First Name; semicolon to seperate)"
        />
        <ButtonElement name="button" :submits="true">Submit</ButtonElement>
      </Vueform>
    </div>
  </div>
</template>

<style>
form {
  background-color: darkslategrey;
  border-radius: 15px;
  padding: 10px;
  width: 100%;
  min-height: fit-content;
  height: 100%;
  align-content: center;
}
</style>
