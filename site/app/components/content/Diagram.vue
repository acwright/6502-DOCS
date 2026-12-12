<script setup lang="ts">
// A drawing from docs/.vitepress/diagrams. If app/assets/diagrams has one by the same name, that is the drawing for
// BIOS 1.x, and the two are the sides of a switch, as two versions of a passage are.
type Drawings = Record<string, () => Promise<string>>
const drawings = import.meta.glob('../../../../docs/.vitepress/diagrams/*.svg', { query: '?raw', import: 'default' }) as Drawings
const drawings1 = import.meta.glob('../../assets/diagrams/*.svg', { query: '?raw', import: 'default' }) as Drawings
const props = defineProps<{ name: string; caption?: string }>()
const load = drawings[`../../../../docs/.vitepress/diagrams/${props.name}.svg`]
if (!load) throw new Error(`There is no drawing called "${props.name}"`)
const { data: svg } = await useAsyncData(`diagram:${props.name}`, async () => ({
  two: await load(),
  one: await drawings1[`../../assets/diagrams/${props.name}.svg`]?.(),
}))
</script>

<template>
  <figure>
    <BiosSwitch v-if="svg?.one">
      <Bios v="2"><div class="drawing" v-html="svg.two" /></Bios>
      <Bios v="1"><div class="drawing" v-html="svg.one" /></Bios>
    </BiosSwitch>
    <div v-else class="drawing" v-html="svg?.two" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
