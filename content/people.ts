/**
 * PLACEHOLDER: testimonials and team members.
 * Testimonials must be real quotes from real clients, used with their permission.
 * Set `sample: false` once an entry is real; sample entries show a visible label.
 */

export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  sample: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Sample quote. Replace with what a real client says about a specific result, for example how the new booking system changed their front desk.",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
    sample: true,
  },
  {
    quote:
      "Sample quote. A strong testimonial names the problem, what Atlas delivered, and one concrete change the client noticed afterwards.",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
    sample: true,
  },
  {
    quote:
      "Sample quote. Ask a client from a different service line, such as social media or interactive PDFs, so the set covers the whole business.",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
    sample: true,
  },
]

export type TeamMember = {
  name: string
  role: string
  /** Path in /public, e.g. /images/team/jane.jpg. Leave empty to show initials. */
  photo: string
  sample: boolean
}

export const team: TeamMember[] = [
  {
    name: "[Team member name]",
    role: "Founder and Managing Director",
    photo: "",
    sample: true,
  },
  {
    name: "[Team member name]",
    role: "Head of Software Development",
    photo: "",
    sample: true,
  },
  {
    name: "[Team member name]",
    role: "Creative Director",
    photo: "",
    sample: true,
  },
  {
    name: "[Team member name]",
    role: "Digital Marketing Lead",
    photo: "",
    sample: true,
  },
]

/** PLACEHOLDER: real client logos (SVG or PNG in /public/images/clients). The logo row stays hidden while this is empty. */
export const clientLogos: { name: string; src: string }[] = []
