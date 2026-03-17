<script setup lang="ts">
</script>

<template>
  <div class="w-full py-16 flex flex-col items-center gap-4">
    <p class="text-terminal-green glow-green text-sm">Loading...</p>
    <div class="w-full max-w-md h-6 border border-terminal-green/50 glow-border bg-terminal-bg p-1">
      <div
        class="h-full bg-terminal-green"
        style="animation: fillBar 500ms linear forwards"
      />
    </div>
  </div>
</template>
