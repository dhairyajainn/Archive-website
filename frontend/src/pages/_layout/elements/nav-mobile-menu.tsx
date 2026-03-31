import { CustomLink } from './custom-link'
import { useLocation, useParams } from 'react-router-dom'
import axios, { AxiosResponse } from 'axios'
import React from 'react'
import { isMobile } from 'react-device-detect'
import Fav from './fav'

const NavMobileMenu = (props: any) => {
  const location = useLocation()
  const [headerMessage, setHeaderMessage] = React.useState<any>()
  const { sportId, status } = useParams()
  const [matchList, setMatchList] = React.useState([])

  // React.useEffect(() => {
  //   axios.get(`headerMessage.json?v=${Date.now()}`).then((res: AxiosResponse) => {
  //     setHeaderMessage(res.data)
  //   })

  // }, [])

  return (
    <div className='header-mobile'>
      <Fav />
      <div className=' header-b-menu'>
        <a href={headerMessage?.headerMessageLink}>{headerMessage?.headerMessage}</a>
      </div>
      {isMobile && !location.pathname.includes('/odds') && !location.pathname.includes('/casino') && <ul className='list-unstyled navbarnav'>
        <li className={'nav-item'}>
          <CustomLink to='/match/4'>Cricket</CustomLink>
        </li>
        <li className={'nav-item'}>
          <CustomLink to='/match/1'>Football</CustomLink>
        </li>
        <li className={'nav-item'}>
          <CustomLink to='/match/2'>Tennis</CustomLink>
        </li>
        <li className={'nav-item'}>
          <CustomLink to='/casino-list-int/19'>Aviator</CustomLink>
        </li>
        <li className={'nav-item'}>
          <CustomLink to='/casino-list-int/22'>Mac88</CustomLink>
        </li>
        <li className={'nav-item'}>
          <CustomLink to='/casino-list-int/20'>Evolution</CustomLink>
        </li>
        <li className={'nav-item'}>
          <CustomLink to='/casino-list-int/19'>Spribe</CustomLink>
        </li>
      </ul>}
    </div>
  )
}
export default NavMobileMenu
