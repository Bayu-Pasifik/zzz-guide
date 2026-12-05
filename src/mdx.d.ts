declare module '*.mdx' {
  import type { ComponentType, ReactElement } from 'react'
  export const frontmatter: Record<string, unknown>
  const Content: (props: {
    components?: Record<string, ComponentType<never> | string>
  }) => ReactElement
  export default Content
}
