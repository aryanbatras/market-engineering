export type ResumeIdentity = {
  name: string
  headline: string
  email: string
  phone: string
  location: string
  website: string
  github: string
  linkedin: string
}

export const emptyResumeIdentity: ResumeIdentity = {
  name: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  github: "",
  linkedin: "",
}

export const identityHasName = (identity: ResumeIdentity): boolean => identity.name.trim().length > 0
