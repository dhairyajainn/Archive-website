import { useParams } from "react-router-dom";
import ICasinoMatch from "../../../models/ICasinoMatch";
import ISport from "../../../models/ISport";
import { selectCasinoMatchList } from "../../../redux/actions/casino/casinoSlice";
import { selectSportList } from "../../../redux/actions/sports/sportSlice";
import { useAppSelector } from "../../../redux/hooks";
import { CustomLink, useNavigateCustom } from "./custom-link";
import { MouseEvent } from "react";
import { toast } from "react-toastify";
import "./sidebar.css"

const SideBar = () => {
  const navigate = useNavigateCustom();
  const sportListState = useAppSelector<{ sports: ISport[] }>(selectSportList);
  const { sportId, matchId } = useParams();
  const gamesList = useAppSelector<any>(selectCasinoMatchList);

  const onCasinoClick = (
    e: MouseEvent<HTMLAnchorElement>,
    Item: ICasinoMatch
  ) => {
    e.preventDefault();
    if (!Item.isDisable && Item.match_id != -1)
      navigate.go(`/casino/${Item.slug}/${Item.match_id}`);
    else toast.warn("This game is suspended by admin, please try again later");
  };

  return (
   <>
   <div className="sidebar d-none col-md-2">
      <div
        style={{ display: "grid"  }}
        className="row-deposit-buttons gap-2 w-100"
      >
        <CustomLink className="btn btn-deposit rounded-0 d-flex items-center" to={"/deposit"}>
        <img src="/depositimg.webp" className="w-1 mr-1" />  Deposit
        </CustomLink>
        <CustomLink className="btn btn-withdraw rounded-0 d-flex items-center" to={"/withdraw"}>
        <img src="/withdrawimg.webp" className="w-1 mr-1" /> Withdraw
        </CustomLink>
        
      </div>

      <div
        data-toggle="collapse"
        data-target=".racing"
        className="sidebar-title"
      >
        <h5 className="d-inline-block m-b-0">Racing</h5>
      </div>
      <nav className="collapse racing show">
        <ul>
          {sportListState.sports.map((sport: ISport) => {
            if (sport.sportId != 7 && sport.sportId != 4339) return;
            return (
              <li key={sport._id} className="nav-item">
                <CustomLink
                  to={`/match/${sport.sportId}`}
                  className={`nav-link ${
                    parseInt(sportId || "0") == sport.sportId
                      ? "router-link-active"
                      : ""
                  }`}
                >
                  <span className="new-launch-text">{sport.name}</span>
                </CustomLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        data-toggle="collapse"
        data-target=".casino"
        className="sidebar-title"
      >
        <h5 className="d-inline-block m-b-0">Others</h5>
      </div>
      <nav className="collapse casino show">
        <ul>
          <li className="nav-item">
            <CustomLink to={`/casino-games`} className={`nav-link`}>
              <span className="new-launch-text blink_me">Our Casino</span>
            </CustomLink>
          </li>
          {/* <li className='nav-item'>
            <CustomLink
              to={`/casino-int/virtual-casino`}
              className={`nav-link`}
            >
              <span className='new-launch-text blink_me'>Our Virtual</span>
            </CustomLink>
          </li> */}
          <li className="nav-item">
            <CustomLink to={`/casino-list-int/1`} className={`nav-link`}>
              <span className="new-launch-text ">Live Casino</span>
            </CustomLink>
          </li>
          {/* <li className='nav-item'>
            <CustomLink
              to={`/casino-int/slots`}
              className={`nav-link`}
            >
              <span className='new-launch-text'>Slot Game</span>
            </CustomLink>
          </li> */}
          {/* <li className='nav-item'>
            <CustomLink
              to={`/casino-int/fantasy`}
              className={`nav-link`}
            >
              <span className='new-launch-text'>Fantasy Game</span>
            </CustomLink>
          </li> */}
        </ul>
      </nav>
      <div
        data-toggle="collapse"
        data-target=".sports"
        className="sidebar-title"
      >
        <h5 className="d-inline-block m-b-0">Sports</h5>
      </div>
      <nav className="collapse sports show">
        <ul>
          {sportListState.sports
            ?.filter((sport: any) => [4, 1, 2].includes(sport?.sportId))
            ?.map((sport: ISport) => (
              <li key={sport._id} className="nav-item">
                <CustomLink
                  to={`/match/${sport.sportId}`}
                  className={`nav-link ${
                    sportId == sport.sportId ? "router-link-active" : ""
                  }`}
                >
                  <i className="far fa-plus-square me-1"></i>
                  <span className="new-launch-text">{sport.name}</span>
                </CustomLink>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  

<div className="sidebar-menu ml-2">

  <CustomLink to="/match/4" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center  px-3 py-3">
      <img src="https://www.reddy888.com/assets/cricket-sidebar-icon-C5omyrdc.svg" className="menu-icon" />
      <span>Cricket</span>
    </div>
  </CustomLink>

  <CustomLink to="/match/1" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="https://www.reddy888.com/assets/football-sidebar-icon-C_dnYWzd.svg" className="menu-icon" />
      <span>Football</span>
    </div>
  </CustomLink>

  <CustomLink to="/match/2" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="/imgs/tenis.svg" className="menu-icon" />
      <span>Tennis</span>
    </div>
  </CustomLink>

  {/* Casino Section */}
  <div className="menu-header px-3 py-2 mt-2" style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Casinos</div>

  <CustomLink to="/casino-list-int/19" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="https://www.reddy888.com/assets/spribe-BsCYpKXd.webp" className="menu-icon" style={{ borderRadius: '4px' }} />
      <span>Aviator</span>
    </div>
  </CustomLink>

  <CustomLink to="/casino-list-int/22" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="https://www.reddy888.com/assets/mac88-gaming-zwaLeLHC.webp" className="menu-icon" style={{ borderRadius: '4px' }} />
      <span>Mac88</span>
    </div>
  </CustomLink>

  <CustomLink to="/casino-list-int/20" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="https://www.reddy888.com/assets/evolution-DpufiSUb.webp" className="menu-icon" style={{ borderRadius: '4px' }} />
      <span>Evolution</span>
    </div>
  </CustomLink>

  <CustomLink to="/casino-list-int/19" className="menu-item" style={{ textDecoration: 'none', color: 'inherit' }}>
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="https://www.reddy888.com/assets/spribe-BsCYpKXd.webp" className="menu-icon" style={{ borderRadius: '4px' }} />
      <span>Spribe</span>
    </div>
  </CustomLink>



  <div className="menu-item">
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="/assets/promotion.svg" className="menu-icon" />
      <span>Promotions</span>
    </div>
  </div>

  <div className="menu-item">
    <div style={{gap:"12px"}} className="d-flex align-items-center gap-3 px-3 py-3">
      <img src="/assets/game.svg" className="menu-icon" />
      <span>Game Rules</span>
    </div>
  </div>

  <div className="menu-header px-3 py-2">Change Language</div>

  <div className="px-3 py-3">
    <select className="form-select">
      <option>English (EN)</option>
      <option>Hindi (IN)</option>
    </select>
  </div>

</div>
    </> 
  );
};
export default SideBar;
