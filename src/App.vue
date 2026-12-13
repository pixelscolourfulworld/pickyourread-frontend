<template>
  <header>
    <img src="/src/assets/logoB.svg" class="logo" />
    <nav class="home-nav">
      <button class="nav-button" @click="$router.push('/')">Table</button>
      <button class="nav-button" @click="$router.push('/new')">New Book</button>
      <button class="nav-button">Button 3</button>
      <button class="nav-button">Button 4</button>
    </nav>
  </header>
  <h1>Books</h1>

  <RouterView id="view" />
</template>
