from manim import *
# Original teaching animation. No upstream scene or narration reused.
class BinaryCarry(Scene):
    def construct(self):
        self.camera.background_color = "#101a2a"
        title = Text("Why 0011 becomes 0100", font_size=44, color=WHITE).to_edge(UP, buff=0.45)
        subtitle = Text("A carry moves value to the next position.", font_size=26, color="#a9bed2").next_to(title, DOWN, buff=0.28)
        self.play(Write(title), FadeIn(subtitle))
        weights = [8, 4, 2, 1]
        bits = [0, 0, 1, 1]
        boxes = VGroup(*[RoundedRectangle(width=1.65, height=1.35, corner_radius=0.15, stroke_color="#53738f", fill_color="#172b42", fill_opacity=1) for _ in weights]).arrange(RIGHT,buff=0.28).shift(UP*0.25)
        labels = VGroup(*[Text(str(w),font_size=32,color="#9cb7cc").next_to(b,UP,buff=0.18) for w,b in zip(weights,boxes)])
        digits = VGroup(*[Text(str(bit),font_size=54,color="#81e6d9" if bit else "#d6e1ec").move_to(b) for bit,b in zip(bits,boxes)])
        self.play(LaggedStart(*[FadeIn(b) for b in boxes],lag_ratio=0.12),FadeIn(labels),FadeIn(digits))
        total = Text("2 + 1 = 3",font_size=37).shift(DOWN*1.12)
        self.play(Write(total)); self.wait(0.6)
        carry = Text("+1",font_size=32,color="#ffd166").next_to(boxes[3],RIGHT,buff=0.25)
        self.play(FadeIn(carry),Indicate(boxes[3],color="#ffd166"))
        def change(i,value):
            new = Text(str(value),font_size=54,color="#81e6d9" if value else "#d6e1ec").move_to(boxes[i])
            return Transform(digits[i],new)
        def note(s):
            return Text(s,font_size=27,color="#ffd166").shift(DOWN*2.1)
        caption=note("Two ones become one group of two.")
        self.play(FadeIn(caption),change(3,0),carry.animate.next_to(boxes[2],DOWN,buff=0.25))
        self.wait(0.7)
        self.play(Transform(caption,note("Two groups of two become one group of four.")),change(2,0),carry.animate.next_to(boxes[1],DOWN,buff=0.25))
        self.wait(0.7)
        self.play(change(1,1),FadeOut(carry),Transform(total,Text("4 = 4",font_size=37,color="#81e6d9").move_to(total)),Transform(caption,note("The value is preserved. Only its grouping changes.")))
        self.play(Indicate(boxes[1],color="#81e6d9")); self.wait(1.3)
