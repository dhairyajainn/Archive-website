import { useParams } from 'react-router-dom'
import ISport from '../../../models/ISport'
import { useAppSelector } from '../../../redux/hooks'
import { selectSportList } from '../../../redux/actions/sports/sportSlice'
import { CustomLink } from './custom-link'

const NavMenu = () => {
  const sportListState = useAppSelector<{ sports: ISport[] }>(selectSportList)
  const { sportId } = useParams()
  return (
    <div className='header-bottom m-t-10 col-md-12'>
      <nav className='navbar navbar-expand-md btco-hover-menu'>
        <button
          type='button'
          data-toggle='collapse'
          data-target='#navbarNavDropdown'
          aria-controls='navbarNavDropdown'
          aria-expanded='false'
          aria-label='Toggle navigation'
          className='navbar-toggler'
        >
          <span className='navbar-toggler-icon' />
        </button>
        <div className='collapse navbar-collapse'>
          <ul className='list-unstyled navbar-nav'>
            <li className='nav-item'>
              <CustomLink to={'/match/4'} className={`nav-link ${sportId == '4' ? 'active' : ''}`}>
                <b>Cricket</b>
              </CustomLink>
            </li>
            <li className='nav-item'>
              <CustomLink to={'/match/1'} className={`nav-link ${sportId == '1' ? 'active' : ''}`}>
                <b>Football</b>
              </CustomLink>
            </li>
            <li className='nav-item'>
              <CustomLink to={'/match/2'} className={`nav-link ${sportId == '2' ? 'active' : ''}`}>
                <b>Tennis</b>
              </CustomLink>
            </li>
            <li className='nav-item'>
              <CustomLink to={'/casino-list-int/19'} className='nav-link'>
                <b>Aviator</b>
              </CustomLink>
            </li>
            <li className='nav-item'>
              <CustomLink to={'/casino-list-int/22'} className='nav-link'>
                <b>Mac88</b>
              </CustomLink>
            </li>
            <li className='nav-item'>
              <CustomLink to={'/casino-list-int/20'} className='nav-link'>
                <b>Evolution</b>
              </CustomLink>
            </li>
            <li className='nav-item'>
              <CustomLink to={'/casino-list-int/19'} className='nav-link'>
                <b>Spribe</b>
              </CustomLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  )
}
export default NavMenu
