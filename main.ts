input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . # . .
        . # # # .
        # # # # #
        # # # # #
        . # . # .
        `)
})
input.onGesture(Gesture.LogoUp, function () {
    music.play(music.stringPlayable("E D F E D E D C ", 121), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.AB, function () {
    basic.showLeds(`
        . # # . .
        # # # # .
        . # # # #
        # # # # .
        . # # . .
        `)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Heart)
})
