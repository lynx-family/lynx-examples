# Checking responsive labels in Explorer

The Flex Shrink example uses `50rpx` for item labels below a viewport width
of 360px and caps them at `24px` from 360px onward. Both items start at 300px in a 400px
column. The first keeps its height and the second shrinks to fill the
remaining space. Check that both lines of text remain visible in the
smaller item.

When testing a breakpoint, reload the page after resizing the window.
Some hosts resize the view without refreshing the media queries until
the next load. Check the labels on both sides of the breakpoint.
