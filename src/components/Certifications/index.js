import React from 'react'
import { Container, Wrapper, Eyebrow, Title, Desc, CardContainer } from './CertifyStyle'
import { certifications } from '../../data/constants'
import CertificationCard from '../Cards/CertificationCard'
import Reveal from '../../utils/Reveal'

const Certifications = ({ openModal, setOpenModal }) => {
  return (
    <Container id="certifications">
      <Wrapper>
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <Eyebrow>Credentials</Eyebrow>
            <Title>Certifications &amp; Fellowships</Title>
            <Desc>
              Fellowships and technical certifications complementing my academic and research work.
            </Desc>
          </div>
        </Reveal>

        <CardContainer>
          {certifications.map((certificate, idx) => (
            <Reveal key={certificate.id ?? idx} delay={idx * 90} fullWidth fullHeight>
              <CertificationCard
                certificate={certificate}
                openModal={openModal}
                setOpenModal={setOpenModal}
              />
            </Reveal>
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Certifications
