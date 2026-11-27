import React from 'react'
import { useState } from 'react'
import { Container, Wrapper, Title, Desc, CardContainer} from './CertifyStyle'
import { certifications, projects } from '../../data/constants'
import CertificationCard from '../Cards/CertificationCard'


const Certifications = ({openModal,setOpenModal}) => {
  const [toggle, setToggle] = useState('all');
  return (
    <Container id="certifications">
      <Wrapper>
        <Title>Certifications</Title>
        <Desc>
          Below are some of my certifications done during academic session through which I gained knowldege of different fields other than my academics.
        </Desc>
        
        <CardContainer>
          {certifications.map((certificate) => (
              <CertificationCard certificate={certificate} openModal={openModal} setOpenModal={setOpenModal}/>
            ))}
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Certifications