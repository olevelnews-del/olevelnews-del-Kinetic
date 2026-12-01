# Manual testing checklist

I (the assistant) did not run this site in a browser. The items below are for you to run.
Mark each item Pass or Fail, and note anything that looks wrong with a screenshot.

## 0. Setup
- [ ] Open `index.html` by double-click, or run `python3 -m http.server 8000` and open `http://localhost:8000`.
- [ ] Open the browser developer tools (F12) and go to the Console tab. Note any red errors.

## 1. Desktop layout (about 1280 px wide)
- [ ] Navigation bar is sticky at the top and shows Home, Explore, Subjects, About, FAQ, and "Get Early Access".
- [ ] Hero heading, quote, and two buttons are visible. The illustration sits on the right.
- [ ] Section headings are readable and well aligned.
- [ ] Cards in "What we are building" sit in three columns.
- [ ] Subject section: Physics is the large card, other subjects are smaller, all marked correctly.
- [ ] Chapter cards: three in a row, each with a preview animation.
- [ ] Footer has four columns and the bottom bar.

## 2. Mobile layout (use Firefox/Chrome dev tools, device mode, around 390 px wide)
- [ ] Navigation collapses to a menu button (three lines) at the top right.
- [ ] Tapping the menu button opens the links. Tapping a link closes the menu and scrolls to the section.
- [ ] No horizontal scrolling anywhere on the page.
- [ ] Text is readable without zooming. Buttons are large enough to tap.
- [ ] Simulation controls stack vertically and the canvas keeps its shape.
- [ ] Form fields are full width and easy to tap.

## 3. Tablet layout (about 768 px wide)
- [ ] Layout switches smoothly between mobile and desktop. Nothing overlaps.

## 4. Navigation and links
- [ ] Every item in the top navigation scrolls to the correct section: Home, Explore, Subjects, About, FAQ.
- [ ] "Get Early Access" (top right) goes to the form.
- [ ] Hero buttons: "Explore the experience" and "Get early access" both work.
- [ ] "See available chapters" on the Physics card goes to the chapters section.
- [ ] "Try the physics demo above" on a sample chapter card goes to the Try the experience section.
- [ ] Footer links work, including "Privacy Policy" and "Terms and Conditions" (these point to placeholder text).
- [ ] "Share the project": on a phone, the share sheet opens. On desktop, the link is copied and the button text changes to "Link copied."

## 5. Each section
- [ ] 01 Navigation: present and correct.
- [ ] 02 Opening: quote, headline, mission text, and both CTAs.
- [ ] 03 What we are building: three cards and the who/why paragraph.
- [ ] 04 Try the experience: simulation runs, says "Conceptual demo," and the readout updates.
- [ ] 05 Subjects: Physics marked "Available: selected chapters"; the other three marked "Coming soon."
- [ ] 06 Chapters: all cards are marked "Sample placeholder," not "Available."
- [ ] 07 How it works: five numbered steps.
- [ ] 08 Philosophy: four principles.
- [ ] 09 Roadmap: three stages, Physics marked as available.
- [ ] 10 Pricing: no price shown, one-time purchase stated, no subscription mentioned.
- [ ] 11 Early access form: see section 7 below.
- [ ] 12 Support: four actions. None of them asks for money.
- [ ] 13 FAQ: each question opens and closes when clicked.
- [ ] 14 Final CTA: both buttons work.
- [ ] 15 Footer: brand, navigation, subjects, contact placeholder.

## 6. Simulations
- [ ] **Ramp demo:** moving the angle slider changes the slope. Moving friction changes whether the block slides. Pause and Restart buttons work.
- [ ] **Spring demo:** the block oscillates. Changing stiffness or mass changes the speed. Readout period updates.
- [ ] **Projectile demo** (chapter cards): ball follows an arc and resets after landing.
- [ ] Every simulation says "Conceptual demo." None is presented as the real product.
- [ ] Switching tabs and returning does not cause errors.
- [ ] With the OS setting "reduce motion" on, the page loads with no reveal animation.

## 7. Registration form
- [ ] Submitting an empty form shows errors on: name, school, class, phone, interest, and consent. The first error gets focus.
- [ ] Phone numbers like `017XXXXXXXX` are accepted. Numbers such as `12345` are rejected with a message.
- [ ] Ticking consent and choosing an interest clears those errors.
- [ ] With all fields valid, submitting shows: "Registration is not connected yet. Your details have not been sent." **It must not show a success message.**
- [ ] Physics is ticked by default in subjects. Other subjects are optional.
- [ ] The form is usable on mobile: all fields are reachable and the keyboard shows the right type (phone shows a number pad).

## 8. Accessibility (keyboard)
- [ ] Press Tab repeatedly. A visible focus ring moves through links, buttons, and fields.
- [ ] Press Enter on FAQ questions and they open.
- [ ] The "Skip to content" link appears when Tab is first pressed.
- [ ] Text is readable against backgrounds (no grey text on grey).

## 9. Console and loading
- [ ] No red errors in the developer console when the page loads.
- [ ] No red errors when you use the simulations, the menu, or the form.
- [ ] Page loads with no broken images (the favicon appears in the tab).

## 10. Final checks
- [ ] Tab title and description are correct.
- [ ] No placeholder text is visible to visitors except where it is clearly marked "placeholder."
