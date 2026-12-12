<script setup lang="ts">
import contents from '../../data/contents.json'
import machines from '../../data/machines.json'

const { machine, setMachine } = useChoices()
const route = useRoute()

// On a page that changes with the machine, each item is that page for the machine. On one that only some machines'
// contents list, it is the page that the others list in its place ("instead" in data/contents.json). Anywhere else it is
// the machine's Welcome page, and with a script it only changes the choice.
const pages = contents.flatMap((s) => s.pages as Page[])
const rest = computed(() => {
  const [, first, ...others] = route.path.split('/')
  return !first ? '' : isMachine(first) ? others.map((part) => `/${part}`).join('') : null
})
const here = computed(() => pages.find((p) => p.only && p.path === route.path.replace(/\/$/, '')))
const target = (id: MachineId) => {
  if (rest.value !== null) return `/${id}${rest.value}`
  if (here.value) return listedFor(here.value, id) ? here.value.path! : here.value.instead!
  return null
}
async function choose(id: MachineId) {
  const to = target(id)
  setMachine(id)
  if (to) await navigateTo(to)
}
</script>

<template>
  <section aria-label="The machine this guide is for" class="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 px-[5%] py-3 backdrop-blur-sm">
    <div role="radiogroup" aria-label="Your machine" class="segmented mx-auto grid grid-cols-5 sm:flex sm:w-fit" @keydown="onArrow">
      <a
        v-for="id in machines.order as MachineId[]"
        :key="id"
        :href="target(id) ?? `/${id}`"
        role="radio"
        :aria-checked="id === machine"
        :aria-label="`${machines.names[id].name}, ${machines.names[id].full}`"
        :tabindex="id === machine ? 0 : -1"
        :data-choice="id"
        @click.exact.prevent="choose(id)"
      >{{ machines.names[id].name }}</a>
    </div>
  </section>
</template>
