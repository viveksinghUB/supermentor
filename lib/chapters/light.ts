import type { RichChapter } from "./types";

export const LIGHT_CHAPTER: RichChapter = {
  id: "c10-09",
  tagline: "Why does a lake show you the sky, and why does a pencil look broken in water? Move the rays yourself and find out.",
  hero: "light-hero",
  book: { label: "NCERT Science, Class 10, Chapter 9", url: "https://ncert.nic.in/textbook.php?jesc1=9-13" },
  sections: [
    {
      id: "reflection",
      title: "How light bounces",
      goal: "state the two laws of reflection and describe the image in a flat mirror.",
      minutes: 7,
      blocks: [
        {
          type: "text",
          body: [
            "You see this page because light leaves it and enters your eye. Most things do not make their own light. They send back some of the light that falls on them. Sending light back is called **reflection**.",
            "In one material, light travels in straight lines. We draw each line as a **ray**, with an arrow to show which way the light goes.",
          ],
        },
        {
          type: "terms",
          items: [
            { term: "Incident ray", meaning: "The ray that arrives at the mirror." },
            { term: "Reflected ray", meaning: "The ray that leaves the mirror." },
            { term: "Normal", meaning: "A line drawn at 90° to the mirror, at the point where the ray hits." },
            { term: "Angle of incidence, i", meaning: "The angle between the incident ray and the normal." },
            { term: "Angle of reflection, r", meaning: "The angle between the reflected ray and the normal." },
          ],
        },
        { type: "figure", id: "light-laws", caption: "Slide to turn the incoming ray. Watch the two angles, *i* and *r*." },
        {
          type: "formula",
          lines: ["angle *i* = angle *r*"],
          note: "Second law: the incident ray, the reflected ray and the normal all lie in one flat plane.",
        },
        {
          type: "callout",
          tone: "mistake",
          title: "Measure from the normal",
          body: ["If a question says a ray makes 25° with the *mirror*, the angle of incidence is not 25°. It is 90° − 25° = 65°."],
        },
        {
          type: "text",
          body: [
            "**A flat mirror.** The image in a plane mirror is upright and the same size as you. It is as far behind the mirror as you are in front. Left and right look swapped.",
            "No light really goes behind the mirror. The rays only *seem* to come from there. An image like this is called **virtual**. You cannot catch it on a screen. If rays really meet at a place, the image there is **real**, and a screen can catch it.",
          ],
        },
        {
          type: "callout",
          tone: "life",
          title: "Why an ambulance has backward letters",
          body: ["The word is painted in reverse on the front. A driver ahead sees it in a mirror, which swaps left and right again, so it reads the right way round."],
        },
      ],
      checks: [
        {
          prompt: "A ray makes an angle of 40° with the surface of a plane mirror. What is the angle of reflection?",
          options: ["40°", "50°", "80°", "90°"],
          answerIndex: 1,
          why: "The angle of incidence is 90° − 40° = 50°, and the angle of reflection is equal to it.",
          traps: {
            0: "40° is measured from the mirror. The law uses the angle from the normal.",
            2: "You doubled the angle. Find the angle from the normal first.",
            3: "90° is the angle between the mirror and the normal, not between the ray and the normal.",
          },
        },
        {
          prompt: "You stand 2 m in front of a plane mirror. How far are you from your image?",
          options: ["1 m", "2 m", "4 m", "It depends on the size of the mirror"],
          answerIndex: 2,
          why: "The image is 2 m behind the mirror, so it is 2 m + 2 m = 4 m away from you.",
          traps: {
            0: "The image is not halfway to the mirror. It is as far behind the mirror as you are in front.",
            1: "2 m is the distance from the mirror to the image. Add your own distance to the mirror.",
            3: "The size of the mirror changes how much of you is seen, not where the image is.",
          },
        },
      ],
    },
    {
      id: "mirrors",
      title: "Curved mirrors",
      goal: "draw rays for concave and convex mirrors and say what the image is like.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          body: [
            "Look at both sides of a shiny steel spoon. The side that curves in acts like a **concave** mirror. The side that bulges out acts like a **convex** mirror. Your face looks very different in each.",
            "A spherical mirror is a small piece of a hollow ball that reflects light.",
          ],
        },
        {
          type: "terms",
          items: [
            { term: "Pole, P", meaning: "The middle point of the mirror." },
            { term: "Centre of curvature, C", meaning: "The centre of the ball that the mirror is a part of." },
            { term: "Principal axis", meaning: "The straight line through P and C." },
            { term: "Principal focus, F", meaning: "Where rays parallel to the axis meet after reflection, or seem to come from." },
            { term: "Focal length, *f*", meaning: "The distance from P to F. It is half the radius of curvature: R = 2*f*." },
          ],
        },
        {
          type: "text",
          body: ["Two rays from the top of the object are enough to find the image:"],
        },
        {
          type: "list",
          items: [
            "A ray **parallel to the axis** reflects through F. For a convex mirror, it reflects as if it came from F behind the mirror.",
            "A ray that hits **the pole** leaves at the same angle on the other side of the axis.",
            "As a check, a ray heading **along a line through C** comes straight back, because it meets the mirror along the normal.",
          ],
        },
        {
          type: "figure",
          id: "light-mirror-lab",
          caption: "Move the object. Stop at 24 cm, 12 cm and 8 cm for the concave mirror, and watch the image change. Here *f* = 12 cm.",
        },
        {
          type: "table",
          caption: "Concave mirror: where the object is decides the image",
          head: ["Object", "Image", "Size", "Nature"],
          rows: [
            ["Very far away", "At F", "Like a point", "Real, inverted"],
            ["Beyond C", "Between F and C", "Smaller", "Real, inverted"],
            ["At C", "At C", "Same size", "Real, inverted"],
            ["Between C and F", "Beyond C", "Larger", "Real, inverted"],
            ["At F", "At infinity", "Very large", "Real, inverted"],
            ["Between F and P", "Behind the mirror", "Larger", "Virtual, erect"],
          ],
        },
        {
          type: "text",
          body: ["A convex mirror is simpler. Wherever you put the object, the image is **virtual, erect and smaller**, and it sits between P and F behind the mirror."],
        },
        {
          type: "callout",
          tone: "life",
          title: "Choosing a mirror",
          body: [
            "A shaving or make-up mirror is concave. Your face is closer than F, so you see it enlarged.",
            "A torch puts its bulb at F of a concave mirror, so the light leaves as a strong parallel beam.",
            "A side mirror on a scooter is convex. The image is always erect, and the mirror shows a wide part of the road.",
          ],
        },
      ],
      checks: [
        {
          prompt: "A concave mirror gives an erect, enlarged image of a tooth. Where is the tooth?",
          options: ["Beyond C", "At C", "Between C and F", "Between F and P"],
          answerIndex: 3,
          why: "Only an object closer than F gives an erect, enlarged image in a concave mirror. That image is virtual.",
          traps: {
            0: "Beyond C, the image is smaller and upside down.",
            1: "At C, the image is the same size and upside down.",
            2: "This image is enlarged, but it is upside down. The question says erect.",
          },
        },
        {
          prompt: "The radius of curvature of a mirror is 36 cm. Its focal length is:",
          options: ["72 cm", "36 cm", "18 cm", "9 cm"],
          answerIndex: 2,
          why: "*f* = [[R|2]] = [[36|2]] = 18 cm.",
          traps: {
            0: "You doubled R. The focus is nearer than C, so *f* must be smaller than R.",
            1: "36 cm is the distance to C. F is halfway.",
            3: "You halved twice.",
          },
        },
        {
          prompt: "Which mirror can **never** form an image on a screen?",
          options: ["Concave only", "Convex only", "Convex and plane", "All three"],
          answerIndex: 2,
          why: "With a real object, convex and plane mirrors only give virtual images. A screen can catch only a real image.",
          traps: {
            0: "A concave mirror does form real images when the object is beyond F.",
            1: "Convex is right, but check the plane mirror too. Is its image real?",
            3: "A concave mirror can do it. Try the lab with the object at 30 cm.",
          },
        },
      ],
    },
    {
      id: "mirror-formula",
      title: "The mirror formula",
      goal: "use signs correctly and calculate where an image forms and how big it is.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          body: ["A careful drawing gives you the image. A formula gives it faster. But the formula works only if every distance has the right sign."],
        },
        { type: "figure", id: "light-signs", caption: "Measure every distance from the pole P. The object stands on the left, so light travels to the right." },
        {
          type: "table",
          caption: "Signs to remember for mirrors",
          head: ["Quantity", "Concave", "Convex"],
          rows: [
            ["Object distance *u*", "−", "−"],
            ["Focal length *f*", "−", "+"],
            ["*v* of a real image", "−", "does not happen"],
            ["*v* of a virtual image", "+", "+"],
          ],
        },
        {
          type: "formula",
          lines: ["[[1|*v*]] + [[1|*u*]] = [[1|*f*]]", "*m* = [[h′|h]] = −[[*v*|*u*]]"],
          note: "u is the object distance, v the image distance, h the object height and h′ the image height.",
        },
        {
          type: "list",
          items: [
            "*m* is negative: the image is inverted and real.",
            "*m* is positive: the image is erect and virtual.",
            "Ignore the sign to compare size. More than 1 means larger. Less than 1 means smaller.",
          ],
        },
        {
          type: "worked",
          title: "A candle and a concave mirror",
          question: "A candle 4 cm tall stands 30 cm in front of a concave mirror of focal length 20 cm. Where is the image, and how tall is it?",
          steps: [
            { say: "Write the values with signs. The object and F are both in front of the mirror.", work: "*u* = −30 cm, *f* = −20 cm, h = +4 cm" },
            { say: "Rearrange the formula before you put numbers in.", work: "[[1|*v*]] = [[1|*f*]] − [[1|*u*]]" },
            { say: "Substitute. Subtracting a negative number means adding.", work: "[[1|*v*]] = −[[1|20]] + [[1|30]] = [[−3 + 2|60]] = −[[1|60]]" },
            { say: "Turn it over to get *v*.", work: "*v* = −60 cm" },
            { say: "Find the magnification.", work: "*m* = −[[*v*|*u*]] = −[[(−60)|(−30)]] = −2" },
            { say: "Multiply by the height of the candle.", work: "h′ = −2 × 4 = −8 cm" },
          ],
          answer: "The image is 60 cm in front of the mirror. It is real, inverted and 8 cm tall.",
        },
        {
          type: "worked",
          title: "A shop's safety mirror",
          question: "A convex mirror in a shop has a focal length of 60 cm. A child 150 cm tall stands 240 cm away. Find the position and height of the image.",
          steps: [
            { say: "F is behind a convex mirror, so *f* is positive.", work: "*u* = −240 cm, *f* = +60 cm, h = +150 cm" },
            { say: "Use the mirror formula.", work: "[[1|*v*]] = [[1|60]] + [[1|240]] = [[5|240]]" },
            { say: "Turn it over.", work: "*v* = +48 cm" },
            { say: "Find the magnification, then the height.", work: "*m* = −[[48|(−240)]] = +0.2, h′ = 0.2 × 150 = 30 cm" },
          ],
          answer: "The image is 48 cm behind the mirror. It is virtual, erect and 30 cm tall.",
        },
        {
          type: "callout",
          tone: "exam",
          title: "Let the signs check your answer",
          body: ["A real image in a mirror has negative *v* and negative *m*. If your two signs do not fit together, look for a slip in the substitution."],
        },
      ],
      checks: [
        {
          prompt: "An object is 15 cm in front of a concave mirror of focal length 10 cm. What is *v*?",
          options: ["−30 cm", "+30 cm", "−6 cm", "+6 cm"],
          answerIndex: 0,
          why: "[[1|*v*]] = −[[1|10]] + [[1|15]] = −[[1|30]], so *v* = −30 cm. The image is real.",
          traps: {
            1: "The size is right. Check the sign: the object is beyond F, so the image is real and in front of the mirror.",
            2: "You added [[1|10]] and [[1|15]]. Put in the signs, and the two terms have opposite signs.",
            3: "This comes from using *f* = +10 cm, which is a convex mirror.",
          },
        },
        {
          prompt: "A mirror gives *m* = −0.5. The image is:",
          options: ["erect and half the size", "inverted and half the size", "inverted and twice the size", "erect and twice the size"],
          answerIndex: 1,
          why: "The minus sign means inverted. The number 0.5 means half the height.",
          traps: {
            0: "The size is right, but a negative *m* means inverted.",
            2: "The image is inverted, but 0.5 is less than 1, so it is smaller.",
            3: "Check both parts: what the sign says, and what the number says.",
          },
        },
        {
          prompt: "For which mirror is the focal length positive in this sign convention?",
          options: ["Concave", "Convex", "Both", "Neither"],
          answerIndex: 1,
          why: "F of a convex mirror lies behind the mirror, in the direction the light was travelling. So *f* is positive.",
          traps: {
            0: "F of a concave mirror is in front, against the light, so *f* is negative.",
            2: "The two focuses lie on opposite sides of the mirror, so the signs differ.",
            3: "One of them has F behind the mirror. Which one?",
          },
        },
      ],
    },
    {
      id: "refraction",
      title: "How light bends",
      goal: "explain refraction, use the refractive index and trace a ray through a glass slab.",
      minutes: 11,
      blocks: [
        {
          type: "text",
          body: ["Put a pencil in a glass of water and look from the side. It seems to break at the surface. The pencil is fine. It is the light that has bent."],
        },
        { type: "figure", id: "light-pencil", caption: "Empty the glass, then add water. Only the light changes." },
        {
          type: "text",
          body: [
            "Light travels at different speeds in different materials. When it crosses into a new material at a slant, the change in speed changes its direction. This bending is called **refraction**.",
            "When light **slows down**, as from air into glass, it bends **towards** the normal. When it **speeds up**, as from glass into air, it bends **away** from the normal. A material where light is slower is called **optically denser**.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          title: "Think of a cart",
          body: ["Push a cart at a slant from a smooth road onto sand. One front wheel reaches the sand first and slows down. The other wheel is still fast, so the cart turns. If both wheels reach the sand together, the cart slows down but goes straight on."],
        },
        { type: "figure", id: "light-refraction", caption: "Change the angle, then the material. One number stays fixed for each material." },
        {
          type: "text",
          body: ["There are two laws of refraction. First, the incident ray, the refracted ray and the normal lie in one plane. Second, for two given materials and one colour of light, [[sin i|sin r]] is constant. This is **Snell's law**."],
        },
        {
          type: "formula",
          lines: ["[[sin i|sin r]] = *n*_{21} = [[*v*_{1}|*v*_{2}]]", "*n* = [[speed of light in vacuum|speed of light in the material]]"],
          note: "Here v₁ and v₂ are speeds of light, not image distances. A refractive index has no unit.",
        },
        {
          type: "table",
          caption: "Refractive index (approximate values)",
          head: ["Material", "*n*", "Speed of light"],
          rows: [
            ["Air", "1.00", "3.0 × 10^{8} m/s"],
            ["Water", "1.33", "2.26 × 10^{8} m/s"],
            ["Ordinary glass", "1.5", "2.0 × 10^{8} m/s"],
            ["Diamond", "2.42", "1.24 × 10^{8} m/s"],
          ],
        },
        {
          type: "worked",
          title: "Into a glass block",
          question: "A ray in air strikes a glass block of refractive index 1.5. The sine of the angle of incidence is 0.60. Find sin r, and the speed of light in the glass. Take the speed in air as 3 × 10^{8} m/s.",
          steps: [
            { say: "Start with Snell's law and make sin r the subject.", work: "sin r = [[sin i|*n*]]" },
            { say: "Substitute.", work: "sin r = [[0.60|1.5]] = 0.40" },
            { say: "For the speed, divide by the refractive index.", work: "*v* = [[3 × 10^{8}|1.5]] = 2 × 10^{8} m/s" },
          ],
          answer: "sin r = 0.40, and light travels at 2 × 10^{8} m/s in the glass. Since sin r is less than sin i, the ray bends towards the normal.",
        },
        {
          type: "text",
          body: ["**Through a glass slab.** The ray bends towards the normal going in, and away from it coming out. The two faces are parallel, so the two bends undo each other. The ray leaves parallel to the way it came, but shifted to one side. This is called **lateral shift**."],
        },
        { type: "figure", id: "light-slab", caption: "The dashed line is the path without the slab. Compare it with the ray that comes out." },
        {
          type: "callout",
          tone: "activity",
          title: "The coin that appears",
          body: ["Put a coin in a steel bowl. Step back until the rim just hides it. Ask a friend to pour in water slowly, without moving the coin. The coin comes into view, because light from it bends over the rim as it leaves the water."],
        },
      ],
      checks: [
        {
          prompt: "A ray goes from glass into air at a slant. It:",
          options: ["bends towards the normal", "bends away from the normal", "goes straight on", "stops at the surface"],
          answerIndex: 1,
          why: "Light is faster in air than in glass. When light speeds up, it bends away from the normal.",
          traps: {
            0: "That happens when light slows down, such as air into glass.",
            2: "It goes straight on only if it arrives along the normal.",
            3: "Light can leave the glass. It changes direction as it does.",
          },
        },
        {
          prompt: "Light travels at 2.5 × 10^{8} m/s in a liquid. Its refractive index is: (speed in vacuum = 3 × 10^{8} m/s)",
          options: ["0.83", "1.2", "5.5", "7.5"],
          answerIndex: 1,
          why: "*n* = [[3 × 10^{8}|2.5 × 10^{8}]] = 1.2.",
          traps: {
            0: "You divided the wrong way round. Light is never faster in a liquid than in vacuum, so *n* must be more than 1.",
            2: "You added the speeds. Refractive index is a ratio.",
            3: "You multiplied. Refractive index is a ratio.",
          },
        },
        {
          prompt: "A ray enters a parallel-sided glass slab at 45°. It leaves at:",
          options: ["28°", "45°", "90°", "0°"],
          answerIndex: 1,
          why: "The bends at the two parallel faces cancel, so the angle of emergence equals the angle of incidence.",
          traps: {
            0: "28° is about the angle inside the glass. The ray bends again when it leaves.",
            2: "It would then run along the surface. Look at the slab figure again.",
            3: "It would leave along the normal only if it had entered along the normal.",
          },
        },
      ],
    },
    {
      id: "lenses",
      title: "Lenses and their images",
      goal: "draw rays through convex and concave lenses and describe the image.",
      minutes: 9,
      blocks: [
        {
          type: "text",
          body: [
            "A lens is a clear material with at least one curved surface. Light bends as it enters and again as it leaves.",
            "A **convex** lens is thicker in the middle. It brings parallel rays together, so it is a *converging* lens. A **concave** lens is thinner in the middle. It spreads rays out, so it is a *diverging* lens.",
          ],
        },
        {
          type: "terms",
          items: [
            { term: "Optical centre, O", meaning: "The central point of a thin lens. A ray through it goes straight on." },
            { term: "Principal focus, F", meaning: "Where parallel rays meet, or seem to come from. A lens has one on each side." },
            { term: "2F", meaning: "The point at twice the focal length from O. It does the job that C does for a mirror." },
          ],
        },
        {
          type: "list",
          items: [
            "A ray **parallel to the axis** passes through F on the far side of a convex lens. For a concave lens, it spreads as if it came from F on the near side.",
            "A ray **through O** does not bend.",
          ],
        },
        { type: "figure", id: "light-lens-lab", caption: "Bring the object in from 60 cm to 4 cm. Find the place where the image flips. Here *f* = 12 cm." },
        {
          type: "table",
          caption: "Convex lens: where the object is decides the image",
          head: ["Object", "Image", "Size", "Nature"],
          rows: [
            ["Very far away", "At F", "Like a point", "Real, inverted"],
            ["Beyond 2F", "Between F and 2F", "Smaller", "Real, inverted"],
            ["At 2F", "At 2F", "Same size", "Real, inverted"],
            ["Between 2F and F", "Beyond 2F", "Larger", "Real, inverted"],
            ["At F", "At infinity", "Very large", "Real, inverted"],
            ["Between F and O", "Same side as the object", "Larger", "Virtual, erect"],
          ],
        },
        {
          type: "text",
          body: ["A concave lens, like a convex mirror, always gives a **virtual, erect and smaller** image of a real object."],
        },
        {
          type: "callout",
          tone: "why",
          title: "Mirror and lens: look for the match",
          body: ["A concave mirror and a convex lens both bring rays together, so their tables have the same pattern. The difference is the side. A mirror's real image is in front of it. A lens lets light through, so its real image is on the far side."],
        },
        {
          type: "callout",
          tone: "mistake",
          title: "Half a lens does not give half an image",
          body: ["Cover the lower half of a convex lens with black paper. Light from every part of the object still passes through the upper half. You get the **whole** image, but dimmer."],
        },
      ],
      checks: [
        {
          prompt: "You use a convex lens as a magnifying glass to read tiny print. The print must be:",
          options: ["beyond 2F", "at 2F", "exactly at F", "between F and O"],
          answerIndex: 3,
          why: "Closer than F, a convex lens gives an erect, enlarged, virtual image. That is what you want for reading.",
          traps: {
            0: "Here the image is smaller and upside down.",
            1: "Here the image is the same size and upside down.",
            2: "At F, the rays leave parallel, so there is no image at a fixed distance.",
          },
        },
        {
          prompt: "An object is 30 cm from a convex lens, and the real image is the same size as the object. The focal length is:",
          options: ["60 cm", "30 cm", "15 cm", "10 cm"],
          answerIndex: 2,
          why: "A same-size real image means the object is at 2F. So 2*f* = 30 cm and *f* = 15 cm.",
          traps: {
            0: "You doubled the distance. The object is at 2F, so halve it.",
            1: "If the object were at F, no image would form at a fixed distance.",
            3: "Use the 2F row of the table: 2*f* = 30 cm.",
          },
        },
        {
          prompt: "The image formed by a concave lens of a real object is always:",
          options: ["real and inverted", "virtual, erect and smaller", "virtual, erect and larger", "real and smaller"],
          answerIndex: 1,
          why: "A concave lens spreads the rays, so they only seem to meet, on the same side as the object.",
          traps: {
            0: "The rays spread out, so they never really meet.",
            2: "An enlarged virtual image comes from a *convex* lens with the object inside F.",
            3: "The size is right, but spreading rays cannot form a real image.",
          },
        },
      ],
    },
    {
      id: "lens-formula",
      title: "Lens formula and power",
      goal: "calculate image position, magnification and the power of a lens.",
      minutes: 10,
      blocks: [
        {
          type: "text",
          body: ["Use the same sign rules as before, but measure from the optical centre O. The object is on the left, so *u* is negative. The focal length is **positive for a convex lens** and **negative for a concave lens**."],
        },
        {
          type: "formula",
          lines: ["[[1|*v*]] − [[1|*u*]] = [[1|*f*]]", "*m* = [[h′|h]] = [[*v*|*u*]]"],
          note: "Both differ from the mirror formulas by one sign.",
        },
        {
          type: "table",
          caption: "Mirror or lens? Check the sign before you start",
          head: ["", "Mirror", "Lens"],
          rows: [
            ["Formula", "[[1|*v*]] + [[1|*u*]] = [[1|*f*]]", "[[1|*v*]] − [[1|*u*]] = [[1|*f*]]"],
            ["Magnification", "−[[*v*|*u*]]", "[[*v*|*u*]]"],
            ["Real image", "*v* is negative", "*v* is positive"],
          ],
        },
        {
          type: "worked",
          title: "A flower and a convex lens",
          question: "A flower 3 cm tall is 18 cm from a convex lens of focal length 12 cm. Find the position, nature and height of the image.",
          steps: [
            { say: "Write the values with signs.", work: "*u* = −18 cm, *f* = +12 cm, h = +3 cm" },
            { say: "Rearrange the lens formula.", work: "[[1|*v*]] = [[1|*f*]] + [[1|*u*]]" },
            { say: "Substitute.", work: "[[1|*v*]] = [[1|12]] − [[1|18]] = [[3 − 2|36]] = [[1|36]]" },
            { say: "Turn it over.", work: "*v* = +36 cm" },
            { say: "Find the magnification and the height.", work: "*m* = [[36|(−18)]] = −2, h′ = −2 × 3 = −6 cm" },
          ],
          answer: "The image is 36 cm from the lens on the far side. It is real, inverted and 6 cm tall.",
        },
        {
          type: "worked",
          title: "Working backwards with a concave lens",
          question: "A concave lens of focal length 30 cm forms an image 12 cm from the lens. How far away is the object?",
          steps: [
            { say: "A concave lens gives a virtual image on the same side as the object, so *v* is negative too.", work: "*v* = −12 cm, *f* = −30 cm" },
            { say: "Make [[1|*u*]] the subject.", work: "[[1|*u*]] = [[1|*v*]] − [[1|*f*]]" },
            { say: "Substitute.", work: "[[1|*u*]] = −[[1|12]] + [[1|30]] = [[−5 + 2|60]] = −[[1|20]]" },
            { say: "Turn it over, then check the size.", work: "*u* = −20 cm, *m* = [[(−12)|(−20)]] = +0.6" },
          ],
          answer: "The object is 20 cm from the lens. The positive *m*, less than 1, fits an erect and smaller image.",
        },
        {
          type: "text",
          body: ["**Power.** A thick magnifying lens bends light sharply and has a short focal length. We say it has more power. Power is 1 divided by the focal length **in metres**. Its unit is the **dioptre**, D."],
        },
        {
          type: "formula",
          lines: ["P = [[1|*f* (in metres)]]", "P = P_{1} + P_{2} + …"],
          note: "The second line is for thin lenses placed in contact. Add the powers with their signs.",
        },
        {
          type: "worked",
          title: "Two lenses together",
          question: "A convex lens of focal length 25 cm touches a concave lens of focal length 50 cm. Find the power and focal length of the pair.",
          steps: [
            { say: "Change both focal lengths to metres, with signs.", work: "*f*_{1} = +0.25 m, *f*_{2} = −0.50 m" },
            { say: "Find each power.", work: "P_{1} = +4 D, P_{2} = −2 D" },
            { say: "Add them.", work: "P = +4 − 2 = +2 D" },
            { say: "Turn the power back into a focal length.", work: "*f* = [[1|2]] m = 0.50 m" },
          ],
          answer: "The pair has a power of +2 D and a focal length of +50 cm, so it acts as a convex lens.",
        },
        {
          type: "callout",
          tone: "life",
          title: "Read a spectacle prescription",
          body: ["A prescription of −1.5 D means a concave lens. One of +2 D means a convex lens. The sign tells you the kind of lens, and the number tells you how strongly it bends light."],
        },
      ],
      checks: [
        {
          prompt: "An object is 30 cm from a convex lens of focal length 20 cm. What is *v*?",
          options: ["+60 cm", "−60 cm", "+12 cm", "−12 cm"],
          answerIndex: 0,
          why: "[[1|*v*]] = [[1|20]] − [[1|30]] = [[1|60]], so *v* = +60 cm. The image is real and on the far side.",
          traps: {
            1: "For a lens, a real image is on the far side, so *v* is positive. Negative is the mirror result.",
            2: "You added [[1|20]] and [[1|30]]. Remember that *u* is −30 cm.",
            3: "Check both signs: *f* is +20 cm and *u* is −30 cm.",
          },
        },
        {
          prompt: "A lens has a power of −2.5 D. It is a:",
          options: ["convex lens, *f* = 40 cm", "concave lens, *f* = −40 cm", "concave lens, *f* = −2.5 cm", "convex lens, *f* = 2.5 m"],
          answerIndex: 1,
          why: "Negative power means concave. *f* = [[1|−2.5]] = −0.40 m = −40 cm.",
          traps: {
            0: "The size is right. A minus sign means a concave lens.",
            2: "It is concave, but 2.5 is the power. Divide 1 by it to get *f* in metres.",
            3: "The sign says concave, and *f* is 1 divided by the power.",
          },
        },
        {
          prompt: "What is the power of a convex lens of focal length 20 cm?",
          options: ["+0.05 D", "+0.2 D", "+5 D", "+20 D"],
          answerIndex: 2,
          why: "20 cm = 0.20 m, and [[1|0.20]] = 5. So P = +5 D.",
          traps: {
            0: "You used centimetres. Change 20 cm to 0.20 m first.",
            1: "0.2 is the focal length in metres. Now divide 1 by it.",
            3: "20 is the focal length in centimetres, not the power.",
          },
        },
      ],
    },
  ],
  formulas: [
    { label: "Law of reflection", formula: "angle *i* = angle *r*" },
    { label: "Focal length of a spherical mirror", formula: "*f* = [[R|2]]" },
    { label: "Mirror formula", formula: "[[1|*v*]] + [[1|*u*]] = [[1|*f*]]" },
    { label: "Magnification, mirror", formula: "*m* = [[h′|h]] = −[[*v*|*u*]]" },
    { label: "Snell's law", formula: "[[sin i|sin r]] = constant" },
    { label: "Refractive index", formula: "*n* = [[speed in vacuum|speed in the material]]" },
    { label: "Lens formula", formula: "[[1|*v*]] − [[1|*u*]] = [[1|*f*]]" },
    { label: "Magnification, lens", formula: "*m* = [[h′|h]] = [[*v*|*u*]]" },
    { label: "Power of a lens", formula: "P = [[1|*f* (in metres)]]" },
    { label: "Thin lenses in contact", formula: "P = P_{1} + P_{2} + …" },
  ],
  recap: [
    "Measure the angles of incidence, reflection and refraction from the normal.",
    "A real image forms where rays meet. A virtual image forms where they only seem to meet.",
    "Concave mirrors and convex lenses bring rays together. Convex mirrors and concave lenses spread them out.",
    "For a real object, convex mirrors and concave lenses always give a virtual, erect, smaller image.",
    "Light bends towards the normal when it slows down, and away when it speeds up.",
    "A parallel-sided slab shifts a slanted ray sideways without changing its final direction.",
    "A convex lens has positive power. A concave lens has negative power.",
  ],
  examTips: [
    "Write *u*, *v* and *f* with their signs before you write the formula.",
    "Put arrows on every ray, and draw virtual rays and virtual images with dashed lines.",
    "Say all three things about an image: real or virtual, erect or inverted, and its size.",
    "Change the focal length to metres before you find power.",
    "Check whether the question says mirror or lens. The two formulas differ by one sign.",
  ],
};
