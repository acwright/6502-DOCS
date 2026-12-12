# The KIMulator

A KIM in software: the same keypad, the same display and the same KC Monitor, on your computer or in a web page. Use it to
try a KIM before you build one, or to work on a program when yours is in another room.

::kim
---
caption: "Here's one now, running in this page. Press ESC on its keypad to start it."
---
::

## In the browser

<https://kimulator.ac6502.org/>

There is nothing to install. Open it, press <kbd>ESC</kbd>, and key in a program as [The Keypad](/kim/using/keyboard) says.
It works on a phone too.

## On your desktop

There is an application for macOS, Windows and Linux. It does everything the web page does, remembers your settings, and adds
[a command line](#from-the-command-line-and-on-your-own-pages). Get it from [the KIMulator's releases](https://github.com/AC6502/AC6502-KIMULATOR/releases/latest).

## What's on the screen

- **The display,** two lines of sixteen characters. Double-click it to fill the window.
- **The keypad.** Click its keys, or click it once and use your own keyboard.
- **The terminal,** on the KIM's serial port. What you type here goes to the KC Monitor, as it does from
  [a real terminal](/kim/using/serial).
- **The breadboards,** with whatever circuit you have chosen for them.

On a small screen they take turns, and the **KIM / TERM / BREADBOARD** switch chooses. A program goes on running whichever
you are looking at.

When the keypad has your keyboard, these are its keys:

| On your keyboard | On the keypad |
|---|---|
| <kbd>0</kbd> to <kbd>9</kbd>, <kbd>A</kbd> to <kbd>F</kbd> | The same |
| <kbd>←</kbd> and <kbd>→</kbd> | `◄` and `►` |
| <kbd>↑</kbd> or <kbd>Enter</kbd> | `▲`, which runs your program |
| <kbd>Insert</kbd>, <kbd>Delete</kbd>, <kbd>Page Up</kbd>, <kbd>Page Down</kbd>, <kbd>Esc</kbd> | `INS`, `DEL`, `PGUP`, `PGDN`, `ESC` |

## The buttons

| Button | What it does |
|---|---|
| **CPU chip** | Loads another BIOS ROM, in place of the built-in one |
| **Document$** | Loads a program from a file, at the address you give |
| **▶ / ■** | Runs or stops the machine |
| **↺** | Reset, as the button on a real KIM. Your program stays in memory |
| **⏻** | Switches off and on again, which clears the memory |
| **⌨** | Puts a full keyboard on the screen, for the terminal |
| **Clipboard** | Types text into the terminal for you |
| **⚙** | Settings |

## Load a program without keying it in

**From a file:** press **Document$**, choose the file, and give it the address `0800`. The file is the program's bytes and
nothing else, such as the `.bin` an assembler makes.

**From a listing:** start the KIM with <kbd>ESC</kbd>, press **Clipboard**, and paste the program in, an address and its
bytes on each line. You would send it to a real KIM from a terminal the same way. This one lights all eight LEDs of the
[circuit below](#put-a-circuit-on-the-breadboards):

```text
0800: A9 FF 8D 00 94 60
```

Then run it from the keypad: key its address, and press `▲`.

## Put a circuit on the breadboards

**Settings → BREADBOARD** chooses what is wired up. The eight LEDs of [Build a circuit](/kim/the-machine#build-a-circuit)
are there, ready for the programs on that page. Changing the circuit resets the KIM, and your program stays in memory.

## Connect it to something real

**Settings → SERIAL** joins the KIM's serial port to one of your computer's, at 19200 baud, 8-N-1.
Whatever is on the other end of the cable then talks to the KIM: a terminal, or another computer. On the web page, this needs a
browser that can use serial ports, such as Chrome or Edge.

## BASIC, and everything else

The KIMulator is a KIM with its `KIM ENABLE` jumper on `KIM`, so it has the keypad and not BASIC. To try BASIC, a screen,
sound or a cartridge, use [the AC6502 emulator](/using/emulator). It has the same Kernal and the same BASIC.

## From the command line, and on your own pages

The desktop application installs a command, `6502-kim`, from **Settings → COMMAND LINE**. It opens a KIM with your program
already loaded:

```sh
6502-kim run --bin 0x0800=counter.bin
```

[The command line](https://github.com/AC6502/AC6502-KIMULATOR/blob/main/docs/COMMAND-LINE.md) has the rest, debugging
included. If you have a web page of your own and want a KIM on it,
[the KIMulator's guide to it](https://github.com/AC6502/AC6502-KIMULATOR/blob/main/docs/EMBEDDING.md) has a piece of HTML to
copy.
