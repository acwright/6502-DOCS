// After the page has taken over from its HTML, all of it, take up the choices the early script put on <html>. Any sooner,
// and the parts still to come don't match the HTML they find, and keep its links.
export default defineNuxtPlugin((nuxtApp) => {
  const done = nuxtApp.hook('app:suspense:resolve', () => {
    done()
    const { setMachine, setBios } = useChoices()
    const { machine, bios } = document.documentElement.dataset
    if (isMachine(machine)) setMachine(machine)
    setBios(bios === '1' ? 1 : 2)
  })
})
