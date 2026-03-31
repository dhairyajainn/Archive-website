/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { Fragment, MouseEvent } from 'react'
import MatchOdds from './match-odds'
import { RoleType } from '../../../models/User'
import Fancy from './fancy'
import MyBetComponent from './my-bet.component'
import PlaceBetBox from './place-bet-box'
import moment from 'moment'
import { useAppSelector } from '../../../redux/hooks'
import { selectUserData } from '../../../redux/actions/login/loginSlice'
import BetLock from '../../../admin-app/pages/bet-lock/bet-lock'
import { Modal } from 'react-bootstrap'
import { useNavigateCustom } from '../../_layout/elements/custom-link'
import UnsetteleBetHistoryAdmin from '../../../admin-app/pages/UnsetteleBetHistory/UnsetteleBetHistoryAdmin'
import { useWebsocketUser } from '../../../context/webSocketUser'

const panelHeaderStyle: React.CSSProperties = {
  background: '#2d5a63',
  color: '#fff',
  padding: '10px 14px',
  fontSize: '13px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
}

const whitePanelStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #d8d8d8',
  borderRadius: '4px',
  overflow: 'hidden',
  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
}

const tabButtonBase: React.CSSProperties = {
  height: '38px',
  border: '1px solid #cfd4d8',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
}

const oneClickBarStyle: React.CSSProperties = {
  marginTop: '10px',
  background: 'linear-gradient(180deg, #2f626c 0%, #2a5862 100%)',
  color: '#fff',
  borderRadius: '10px',
  padding: '12px 14px',
  border: '1px solid rgba(255,255,255,0.08)',
  boxShadow: '0 8px 22px rgba(18, 40, 45, 0.16)',
}

type StakeKey = 's1' | 's2' | 's3' | 's4'

const marketSectionStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #d9d9d9',
  borderRadius: '4px',
  overflow: 'hidden',
  marginBottom: '12px',
}

const marketHeaderTopRow: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  flexWrap: 'wrap',
}

const marketHeaderLeft: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  flexWrap: 'wrap',
}

const marketTitleStyle: React.CSSProperties = {
  fontSize: '16px',
  fontWeight: 800,
  color: '#1b1b1b',
  textTransform: 'uppercase',
  lineHeight: 1.2,
  margin: 0,
}

const marketSubTextStyle: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: 700,
  color: '#1b1b1b',
  marginTop: '3px',
}

const badgeButton = (bg: string): React.CSSProperties => ({
  border: 'none',
  background: bg,
  color: '#fff',
  fontSize: '12px',
  fontWeight: 700,
  padding: '7px 14px',
  borderRadius: '9px',
  lineHeight: 1,
  cursor: 'pointer',
  boxShadow: 'inset 0 -1px 0 rgba(0,0,0,0.08)',
})

const backLayHeaderStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '6px',
  minWidth: '220px',
  textAlign: 'center',
  fontSize: '13px',
  fontWeight: 800,
  color: '#111',
}

const MarketSection = ({
  title,
  minMax,
  children,
  showButtons = true,
}: {
  title: string
  minMax: string
  children: React.ReactNode
  showButtons?: boolean
}) => {
  return (
    <div style={marketSectionStyle}>
      <div style={{ padding: '12px 12px 6px 12px' }}>
        <div style={marketHeaderTopRow}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={marketHeaderLeft}>
              <span
                style={{
                  fontSize: '20px',
                  color: '#222',
                  lineHeight: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                ☆
              </span>

              <div>
                <h3 style={marketTitleStyle}>{title}</h3>
                <div style={marketSubTextStyle}>{minMax}</div>
              </div>

              {showButtons && (
                <>
                  <button type='button' style={badgeButton('#c58f97')}>
                    Cashout
                  </button>
                  <button type='button' style={badgeButton('#9ed58e')}>
                    Loss Cut
                  </button>
                </>
              )}
            </div>
          </div>

          <div style={backLayHeaderStyle}>
            <div>BACK</div>
            <div>LAY</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 8px 8px 8px' }}>{children}</div>
    </div>
  )
}

const MatchDetail = (props: any) => {
  const userState = useAppSelector(selectUserData)
  const { socketUser } = useWebsocketUser()
  const [show, setShow] = React.useState(false)

  const [oneClickEnabled, setOneClickEnabled] = React.useState(true)
  const [activeSideTab, setActiveSideTab] = React.useState<'betslip' | 'openbets'>('betslip')
  const [showStakeEditor, setShowStakeEditor] = React.useState(false)
  const [isEditingStakes, setIsEditingStakes] = React.useState(false)
  const [selectedStake, setSelectedStake] = React.useState<StakeKey>('s1')

  const [stakeValues, setStakeValues] = React.useState<Record<StakeKey, string>>({
    s1: '100',
    s2: '500',
    s3: '1000',
    s4: '5000',
  })

  const navigate = useNavigateCustom()

  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)

  const showAllBet = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (userState.user.role !== RoleType.user) {
      handleShow()
      return
    }
    navigate.go('/unsettledbet')
  }

  const updateStakeValue = (key: StakeKey, value: string) => {
    const cleanValue = value.replace(/[^\d]/g, '')
    setStakeValues((prev) => ({
      ...prev,
      [key]: cleanValue,
    }))
  }

  const renderStakeEditor = () => {
    if (!showStakeEditor) return null

    const stakeKeys: StakeKey[] = ['s1', 's2', 's3', 's4']

    return (
      <div
        style={{
          marginTop: '6px',
          background: '#2d5a63',
          borderRadius: '6px',
          padding: '8px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <span style={{ fontSize: '11px', color: '#fff' }}>Quick Stakes</span>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => setIsEditingStakes(!isEditingStakes)}
              style={{
                border: 'none',
                background: '#ffffff20',
                color: '#fff',
                width: '26px',
                height: '26px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              ✏️
            </button>

            <button
              onClick={() => {
                setShowStakeEditor(false)
                setIsEditingStakes(false)
              }}
              style={{
                border: 'none',
                background: '#ffffff20',
                color: '#fff',
                width: '26px',
                height: '26px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              ✕
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px',
          }}
        >
          {stakeKeys.map((key) => {
            const isSelected = selectedStake === key

            return isEditingStakes ? (
              <input
                key={key}
                value={stakeValues[key]}
                onClick={() => setSelectedStake(key)}
                onChange={(e) => updateStakeValue(key, e.target.value)}
                style={{
                  height: '42px',
                  borderRadius: '10px',
                  border: 'none',
                  background: isSelected ? '#000' : '#f3f3f3',
                  color: isSelected ? '#fff' : '#000',
                  textAlign: 'center',
                  fontSize: '16px',
                  fontWeight: 600,
                  outline: 'none',
                }}
              />
            ) : (
              <button
                key={key}
                onClick={() => setSelectedStake(key)}
                style={{
                  height: '42px',
                  borderRadius: '10px',
                  border: 'none',
                  background: isSelected ? '#000' : '#f3f3f3',
                  color: isSelected ? '#fff' : '#000',
                  fontSize: '16px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {stakeValues[key]}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <>
      <div
        className={userState.user.role !== RoleType.user ? 'admin-match-detail' : 'featured-box'}
        style={{
          padding: 0,
          background: '#efefef',
          minHeight: '100vh',
        }}
      >
        <div
          style={{
            background: '#f5f5f5',
            border: '1px solid #d8d8d8',
            borderBottom: '0',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderRadius: '4px 4px 0 0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '4px',
                background: '#ead9dc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#5b5b5b',
                fontSize: '12px',
              }}
            >
              <i className='fa fa-chevron-left' />
            </div>

            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                border: '2px solid #de3a52',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#de3a52',
                fontSize: '11px',
              }}
            >
              <i className='fa fa-play' style={{ marginLeft: '2px' }} />
            </div>

            <div>
              <h2
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  margin: 0,
                  color: '#1b2328',
                }}
              >
                {props.currentMatch?.name}
              </h2>
              <div
                style={{
                  fontSize: '12px',
                  color: '#6b6f73',
                  marginTop: '2px',
                  fontWeight: 600,
                }}
              >
                {moment(props.currentMatch?.matchDateTime).format('hh:mm A  DD MMM, YYYY')}
              </div>
            </div>
          </div>

          <div style={{ color: '#e74c5f', fontSize: '16px' }}>
            <i className='fa fa-info-circle' />
          </div>
        </div>

        <div className='row' style={{ margin: 0 }}>
          <div className='col-lg-8 col-md-8 col-12 pr-lg-2 pr-md-2 pr-0'>
            <div style={{ ...whitePanelStyle, borderRadius: '0 0 4px 4px' }}>
              <div style={panelHeaderStyle}>
                Scorecard
                <span style={{ float: 'right', opacity: 0.9 }}>
                  <i className='fa fa-chevron-up' />
                </span>
              </div>

              <div style={{ padding: '10px' }}>
                {props.scoreBoard()}
                {props.t10Tv(450)}
              </div>
            </div>

            <div className='markets' style={{ marginTop: '12px' }}>
              {props.markets && (
                <MarketSection title='Match Odds' minMax='( MIN:100 MAX:10K )'>
                  <MatchOdds data={props.markets} />
                </MarketSection>
              )}
            </div>

            {props.fancies &&
              props.currentMatch &&
              props.currentMatch.sportId == '4' &&
              !String(props?.currentMatch?.matchId).startsWith('1313') && (
                <Fragment>
                  <div style={{ marginTop: '12px' }}>
                    <MarketSection title='Bookmaker' minMax='( MIN:100 MAX:100K )'>
                      {/* @ts-expect-error */}
                      <Fancy socketUser={socketUser} fancies={props.fancies} matchId={props.matchId!} />
                    </MarketSection>
                  </div>
                </Fragment>
              )}
          </div>

          <div
            id='sidebar-right'
            className='col-lg-4 col-md-4 col-12 pl-lg-2 pl-md-2 pl-0'
          >
            <div className='ps'>
              <div className='sidebar-right-inner'>
                <div style={whitePanelStyle}>
                  <div style={panelHeaderStyle}>
                    Available Credit
                    <span style={{ float: 'right' }}>
                      <i className='fa fa-chevron-up' />
                    </span>
                  </div>

                  <div style={{ padding: '8px' }}>
                    <div
                      style={{
                        border: '1px solid #d9dcdf',
                        background: '#f6f6f6',
                        borderRadius: '4px',
                        padding: '7px 10px',
                        marginBottom: '8px',
                        fontSize: '10px',
                        fontWeight: 700,
                        color: '#555',
                        textTransform: 'uppercase',
                      }}
                    >
                      Balance
                    </div>

                    <div className='row' style={{ margin: 0 }}>
                      <div className='col-6' style={{ paddingLeft: 0, paddingRight: '4px' }}>
                        <div
                          style={{
                            border: '1px solid #d9dcdf',
                            background: '#f4f4f4',
                            borderRadius: '4px',
                            padding: '8px 10px',
                            minHeight: '60px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '10px',
                              fontWeight: 700,
                              color: '#555',
                              textTransform: 'uppercase',
                              marginBottom: '4px',
                            }}
                          >
                            Free Cash
                          </div>
                          <div
                            style={{
                              fontSize: '18px',
                              lineHeight: 1.1,
                              fontWeight: 500,
                              color: '#111',
                            }}
                          >
                            0.00
                          </div>
                        </div>
                      </div>

                      <div className='col-6' style={{ paddingRight: 0, paddingLeft: '4px' }}>
                        <div
                          style={{
                            border: '1px solid #d9dcdf',
                            background: '#f4f4f4',
                            borderRadius: '4px',
                            padding: '8px 10px',
                            minHeight: '60px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '10px',
                              fontWeight: 700,
                              color: '#555',
                              textTransform: 'uppercase',
                              marginBottom: '4px',
                            }}
                          >
                            Net Exposure
                          </div>
                          <div
                            style={{
                              fontSize: '18px',
                              lineHeight: 1.1,
                              fontWeight: 500,
                              color: '#111',
                            }}
                          >
                            &nbsp;
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={oneClickBarStyle}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        margin: 0,
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type='checkbox'
                        checked={oneClickEnabled}
                        onChange={(e) => {
                          setOneClickEnabled(e.target.checked)
                          setShowStakeEditor(e.target.checked)
                          if (!e.target.checked) {
                            setIsEditingStakes(false)
                          }
                        }}
                        style={{
                          width: '20px',
                          height: '20px',
                          cursor: 'pointer',
                          accentColor: '#2384ff',
                        }}
                      />
                      <span style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>
                        1 Click Betting Enabled
                      </span>
                    </label>

                    <button
                      type='button'
                      onClick={() => {
                        setShowStakeEditor(true)
                        setIsEditingStakes(true)
                      }}
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        border: '1px solid rgba(255,255,255,0.14)',
                        background: 'transparent',
                        color: '#fff',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      title='Edit stakes'
                    >
                      <i className='fa fa-pencil' />
                    </button>
                  </div>
                </div>

                {renderStakeEditor()}

                <div
                  style={{
                    marginTop: '8px',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr auto',
                    gap: '8px',
                    alignItems: 'center',
                  }}
                >
                  <button
                    type='button'
                    onClick={() => setActiveSideTab('betslip')}
                    style={{
                      ...tabButtonBase,
                      background: activeSideTab === 'betslip' ? '#2d5a63' : '#fff',
                      color: activeSideTab === 'betslip' ? '#fff' : '#111',
                      borderRadius: '10px 0 0 10px',
                    }}
                  >
                    Betslip
                  </button>

                  <button
                    type='button'
                    onClick={() => setActiveSideTab('openbets')}
                    style={{
                      ...tabButtonBase,
                      background: activeSideTab === 'openbets' ? '#2d5a63' : '#fff',
                      color: activeSideTab === 'openbets' ? '#fff' : '#111',
                      borderRadius: '0 10px 10px 0',
                    }}
                  >
                    Open Bets
                  </button>

                  <button
                    type='button'
                    onClick={() => {
                      setShowStakeEditor(true)
                      setIsEditingStakes(true)
                    }}
                    style={{
                      ...tabButtonBase,
                      background: '#2d5a63',
                      color: '#fff',
                      borderRadius: '4px',
                      padding: '0 14px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Edit Stakes
                  </button>
                </div>

                {userState?.user?.role && userState.user.role !== RoleType.user && (
                  <div style={{ marginTop: '12px' }}>
                    <BetLock markets={props.marketDataList.markets} />
                  </div>
                )}

                <div style={{ marginTop: '12px' }}>{props.otherTv()}</div>

                {activeSideTab === 'betslip' && (
                  <div style={{ marginTop: '12px' }}>
                    <PlaceBetBox stake={props.marketDataList?.stake || {}} />
                  </div>
                )}

                {activeSideTab === 'openbets' && (
                  <div className='card m-b-10 my-bet' style={{ ...whitePanelStyle, marginTop: '12px' }}>
                    <div
                      className='card-header'
                      style={{
                        ...panelHeaderStyle,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <h6
                        className='card-title d-inline-block'
                        style={{ margin: 0, fontSize: '13px', fontWeight: 700 }}
                      >
                        Open Bets
                      </h6>
                      <a
                        href='#'
                        onClick={showAllBet}
                        className='card-title d-inline-block'
                        style={{
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: 600,
                          textDecoration: 'none',
                        }}
                      >
                        View All
                      </a>
                    </div>

                    <div
                      className='card-body'
                      style={{
                        padding: '14px',
                        background: '#f8f8f8',
                      }}
                    >
                      <MyBetComponent />
                    </div>
                  </div>
                )}
              </div>

              <div className='ps__rail-x' style={{ left: 0, bottom: 0 }}>
                <div className='ps__thumb-x' tabIndex={0} style={{ left: 0, width: 0 }} />
              </div>
              <div className='ps__rail-y' style={{ top: 0, right: 0 }}>
                <div className='ps__thumb-y' tabIndex={0} style={{ top: 0, height: 0 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal show={show} onHide={handleClose} size={'lg'}>
        <Modal.Header closeButton>
          <Modal.Title>Bets</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <UnsetteleBetHistoryAdmin matchId={props.matchId!} hideHeader={true} />
        </Modal.Body>
      </Modal>
    </>
  )
}

export default React.memo(MatchDetail)