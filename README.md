# Layout Caliper

Measure horizontal viewport overflow and undersized controls in CSS pixels. Choose your own minimum side. Example CLI input:

    {"viewport":320,"minSide":40,"boxes":[{"x":290,"width":40,"height":32}]}

Box 0 extends 10 pixels beyond the right edge and falls 8 pixels short of the minimum. Each issue uses the zero-based input index. All dimensions are finite, nonnegative and at most one billion. The viewport must be positive. x may be negative.

In a browser module after layout settles:

    import {measure} from './index.js'
    const report = measure(document.querySelectorAll('button'), document.documentElement.clientWidth, 40)

Select visible controls only. Empty selections throw. The adapter reads bounding rectangles, ignoring text and attributes. Results do not account for clipping ancestors, occlusion or visual quality.

Node 22+, zero dependencies. Run node --test. Pipe one bounded JSON document into node cli.js or import {evaluate} from ./index.js. Exit 0 on pass, 1 on a failed check, 2 on invalid input. Include synthetic examples in issue reports. MIT.
