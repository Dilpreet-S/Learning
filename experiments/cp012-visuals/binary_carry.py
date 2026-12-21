"""Original Learning scene: value-preserving binary carries, no copied scenes."""
from manim import *
class BinaryCarryReview(Scene):
    def construct(self):
        self.camera.background_color = "#102432"
        ink, mint, amber, slate = "#E5F2F5", "#91F0C7", "#FFD08D", "#668B9A"
        def text(value, size=28, color=ink):
            return Text(value, font="DejaVu Sans", font_size=size, color=color)
        self.add(text("Why adding 1 to 0011 gives 0100", 40).move_to(UP*3.35))
        self.add(text("Each column holds a group twice as large as the next.", 25, slate).move_to(UP*2.78))
        xs = [-3.9,-1.3,1.3,3.9]
        for x,w in zip(xs,[8,4,2,1]):
            self.add(RoundedRectangle(width=2.2,height=2.5,corner_radius=.12,stroke_color=slate,fill_color="#203947",fill_opacity=1).move_to([x,.55,0]))
            self.add(text(f"{w} per group",22,slate).move_to([x,2.05,0]))
        def dot(x,y): return Circle(radius=.19,stroke_color=amber,fill_color=amber,fill_opacity=1).move_to([x,y,0])
        two = VGroup(dot(1.05,.6),dot(1.55,.6))
        one = dot(3.65,.6); new = dot(4.15,.6)
        self.add(two,one)
        digits = [text(str(v),42,mint if v else slate).move_to([x,-1.08,0]) for x,v in zip(xs,[0,0,1,1])]
        self.add(*digits)
        caption = text("2 + 1 = 3 counters",30).move_to(DOWN*2.0);self.add(caption);self.wait(1)
        def caption_change(value):
            nonlocal caption
            target = text(value,28).move_to(DOWN*2.0)
            self.play(FadeOut(caption),run_time=.2);self.play(FadeIn(target),run_time=.25);caption=target
        caption_change("Add one new counter: there are four in total.")
        # A second ones token makes the board noncanonical. Do not leave
        # a stale 0011 under it (or suggest that a binary digit can be 2).
        regroup = text("Regrouping: binary digits return after the carries", 26, mint).move_to(DOWN*1.08)
        self.play(FadeOut(VGroup(*digits)), FadeIn(regroup),run_time=.25)
        self.play(FadeIn(new,scale=.5),run_time=.55)
        self.wait(.6)
        caption_change("Two ones become one group of two.")
        # The same two objects move to the twos column, maintaining their count.
        self.play(one.animate.move_to([1.05,0,0]),new.animate.move_to([1.55,0,0]),run_time=.85)
        self.wait(.7)
        caption_change("Two groups of two become one group of four.")
        self.play(two[0].animate.move_to([-1.55,.6,0]),two[1].animate.move_to([-1.05,.6,0]),one.animate.move_to([-1.55,0,0]),new.animate.move_to([-1.05,0,0]),run_time=.9)
        self.wait(.6)
        final = [0,1,0,0]
        final_digits = VGroup(*(text(str(v),42,mint if v else slate).move_to([x,-1.08,0]) for x,v in zip(xs,final)))
        self.play(FadeOut(regroup), run_time=.2)
        self.play(FadeIn(final_digits), run_time=.45)
        caption_change("0100 = 4. Regrouping preserves the four counters.")
        self.play(Indicate(two[0],color=mint),run_time=.6);self.wait(1.4)
