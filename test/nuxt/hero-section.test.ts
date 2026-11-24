import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { siteConfig } from '#shared/site.config'
import HeroSection from '~/components/HeroSection.vue'

describe('HeroSection', () => {
  it('leads with the tagline and states what kind of engineer this is', async () => {
    const wrapper = await mountSuspended(HeroSection, {
      props: {
        statement: 'Software engineer specialising in backend systems.',
        headline: 'Finding elegance in chaos, one system at a time.',
        location: 'Brazil',
      },
      route: '/',
    })

    expect(wrapper.text()).toContain(siteConfig.tagline)
    expect(wrapper.find('h1').text()).toBe('Software engineer specialising in backend systems.')
    expect(wrapper.text()).toContain('Finding elegance in chaos')
    expect(wrapper.text()).toContain('Based in Brazil')
  })

  it('falls back to the job title when there is no statement', async () => {
    const wrapper = await mountSuspended(HeroSection, {
      props: { location: 'Brazil' },
      route: '/',
    })

    expect(wrapper.find('h1').text()).toBe('Software Engineer')
  })

  it('links to the work and to the résumé', async () => {
    const wrapper = await mountSuspended(HeroSection, {
      props: { location: 'Brazil' },
      route: '/',
    })

    const hrefs = wrapper.findAll('a').map((link) => link.attributes('href'))
    expect(hrefs).toContain('/projects')
    expect(hrefs).toContain('/cv')
  })

  it('renders the configured avatar', async () => {
    const wrapper = await mountSuspended(HeroSection, {
      props: { location: 'Brazil' },
      route: '/',
    })

    expect(wrapper.find('img').attributes('src')).toContain(siteConfig.avatar.gravatarHash)
  })
})
