/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { Fragment } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
import MyBetComponent from './my-bet.component'
import moment from 'moment'
import MatchOdds from './match-odds'
import PlaceBetBox from './place-bet-box'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import { selectBetCount } from '../../../redux/actions/bet/betSlice'
import Fancy from './fancy'
import { useWebsocketUser } from '../../../context/webSocketUser'

const sectionHeaderStyle: React.CSSProperties = {
  background: '#2d5a63',
  color: '#fff',
  padding: '9px 12px',
  fontSize: '12px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
  borderRadius: '4px 4px 0 0',
}

const boxStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #d8d8d8',
  borderRadius: '4px',
  overflow: 'hidden',
  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
}

const MatchDetailWrapper = (props: any) => {
  const dispatch = useAppDispatch()
  const betCount = useAppSelector(selectBetCount)
  const [tavstatus, settvstatus] = React.useState<boolean>(false)
  const { socketUser } = useWebsocketUser()

  return (
    <>
      <div className='prelative' style={{ background: '#efefef', minHeight: '100vh' }}>
        <div
          style={{
            background: '#f5f5f5',
            borderBottom: '1px solid #d8d8d8',
            padding: '10px 12px',
          }}
        >
          <div className='d-flex justify-content-between align-items-center'>
            <div className='d-flex align-items-center' style={{ gap: '10px', maxWidth: '82%' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '4px',
                  background: '#ead9dc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666',
                  fontSize: '11px',
                }}
              >
                <i className='fa fa-chevron-left' />
              </div>

              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: '2px solid #de3a52',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#de3a52',
                  fontSize: '10px',
                }}
              >
                <i className='fa fa-play' style={{ marginLeft: '2px' }} />
              </div>

              <div style={{ minWidth: 0 }}>
                <h2
                  style={{
                    fontSize: '16px',
                    margin: 0,
                    fontWeight: 700,
                    color: '#1b2328',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {props.currentMatch?.name}
                </h2>
                <div
                  style={{
                    fontSize: '11px',
                    color: '#6b6f73',
                    fontWeight: 600,
                    marginTop: '2px',
                  }}
                >
                  {moment(props.currentMatch?.matchDateTime).format('hh:mm A  DD MMM, YYYY')}
                </div>
              </div>
            </div>

            <div style={{ color: '#e74c5f', fontSize: '15px' }}>
              <i className='fa fa-info-circle' />
            </div>
          </div>
        </div>

        <Tabs defaultActiveKey='home' id='match-mobile-tabs'>
          <Tab eventKey='home' title='ODDS'>
            <div style={{ padding: '10px' }}>
              <div style={boxStyle}>
                <div style={sectionHeaderStyle}>Scorecard</div>
                <div style={{ padding: '10px' }}>
                  {props.scoreBoard()}
                  {tavstatus && props.otherTv()}
                  {props.t10Tv(250)}
                </div>
              </div>

              <div className='markets' style={{ marginTop: '10px' }}>
                <div className='main-market' style={boxStyle}>
                  <div style={sectionHeaderStyle}>Market Odds</div>
                  <div style={{ padding: '8px' }}>
                    {props.markets && <MatchOdds data={props.markets} />}
                  </div>
                </div>
              </div>

              {props.fancies &&
                props.currentMatch &&
                props.currentMatch.sportId == '4' &&
                !String(props?.currentMatch?.matchId).startsWith('1313') && (
                  <Fragment>
                    <div style={{ marginTop: '10px' }}>
                      {/* @ts-expect-error */}
                      {<Fancy socketUser={socketUser} fancies={props.fancies} matchId={props.matchId!} />}
                    </div>
                  </Fragment>
                )}

              <div style={{ marginTop: '10px' }}>
                <PlaceBetBox stake={props.marketDataList?.stake || {}} />
              </div>
            </div>
          </Tab>

          <Tab eventKey='profile' title={`PLACED BET (${betCount})`}>
            <div style={{ padding: '10px' }}>
              <div className='card m-b-10 my-bet' style={boxStyle}>
                <div className='card-header' style={sectionHeaderStyle}>
                  <h6 className='card-title d-inline-block' style={{ margin: 0, fontSize: '12px' }}>
                    My Bet
                  </h6>
                </div>
                <div className='card-body' style={{ padding: '12px', background: '#f8f8f8' }}>
                  <MyBetComponent />
                </div>
              </div>
            </div>
          </Tab>
        </Tabs>

        <div
          className='csmobileround'
          style={{
            top: '16px',
            right: '12px',
            background: '#2d5a63',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <span onClick={() => settvstatus(tavstatus ? false : true)}>
            <i className='fa fa-tv'></i>
          </span>
        </div>
      </div>
    </>
  )
}

export default React.memo(MatchDetailWrapper)