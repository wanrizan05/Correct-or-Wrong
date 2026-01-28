input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 1000; index++) {
        music.play(music.stringPlayable("C B E G G E B C ", 100), music.PlaybackMode.UntilDone)
    }
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("Correct or Wrong?")
})
radio.onReceivedString(function (receivedString) {
    if (Math.randomBoolean()) {
        basic.showLeds(`
            . . . . #
            . . . # .
            # . # . .
            . # . . .
            . . . . .
            `)
    } else {
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
    }
})
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 1000; index++) {
        music.play(music.stringPlayable("- - - - - - - - ", 100), music.PlaybackMode.UntilDone)
    }
})
for (let index = 0; index < 5; index++) {
    basic.showLeds(`
        . . . . #
        . . . # .
        # . # . .
        . # . . .
        . . . . .
        `)
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
    basic.clearScreen()
}
