/* eslint-disable */
import React from 'react'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import {
  betPopup,
  selectBetPopup,
  selectPlaceBet,
  selectBetCount,
  setBetCount,
} from '../../../redux/actions/bet/betSlice'
import { IUserBetStake } from '../../../models/IUserStake'
import IBet, { IBetOn, IBetType } from '../../../models/IBet'
import { getPlaceBetAction } from '../../../redux/actions/bet/bet.action'
import { IApiStatus } from '../../../models/IApiStatus'
import { useWebsocketUser } from '../../../context/webSocketUser'
import { OddsType } from '../../../models/IMarket'

const PlaceBetBox = ({ stake }: { stake: IUserBetStake }) => {
  const dispatch = useAppDispatch()
  const betValues = useAppSelector(selectBetPopup)
  const getPlaceBet = useAppSelector(selectPlaceBet)
  const betCount = useAppSelector(selectBetCount)
  const { socketUser } = useWebsocketUser()

  const [betObj, setBetObj] = React.useState<IBet>({} as IBet)

  React.useEffect(() => {
    setBetObj({
      ...betValues.betData,
      odds:
        typeof betValues.betData.odds === 'string'
          ? parseFloat(betValues.betData.odds)
          : betValues.betData.odds,
    })
  }, [betValues.betData])

  React.useEffect(() => {
    if (getPlaceBet.status === IApiStatus.Done) {
      socketUser.emit('place-bet', getPlaceBet.bet)
      dispatch(betPopup({ isOpen: false, betData: {} as IBet }))
      dispatch(setBetCount(betCount + 1))
    }
  }, [getPlaceBet.status])

  const calculatePnlF = (betValue: IBet) => {
    let pnl = 0
    let exposure = 0

    if (Object.keys(betValue).length > 0) {
      if (betValue.betOn == IBetOn.MATCH_ODDS || betValue.gtype === 'fancy1') {
        if (betValue.isBack) {
          pnl = betValue.odds * betValue.stack - betValue.stack
          exposure = -1 * betValue.stack
        } else {
          pnl = betValue.stack
          exposure = -1 * (betValue.odds * betValue.stack - betValue.stack)
        }
      } else if (betValue.betOn != IBetOn.CASINO) {
        if (betValue.isBack) {
          pnl = (betValue.volume * betValue.stack) / 100
          exposure = -betValue.stack
        } else {
          exposure = -((betValue.volume * betValue.stack) / 100)
          pnl = betValue.stack
        }
      } else if (betValue.betOn == IBetOn.CASINO) {
        if (betValue.matchId == 33) {
          pnl = 0
          exposure = -50 * betValue.stack * 1.0
        } else if (betValue.matchId == 9) {
          if (betValue.isBack) {
            pnl = (betValue.odds / 100) * betValue.stack
            exposure = -betValue.stack
          } else {
            pnl = betValue.stack
            exposure = -1 * (betValue.odds * betValue.stack - betValue.stack)
          }
        } else if (betValue.fancystatus == 'yes') {
          if (betValue.isBack) {
            pnl = (betValue.volume * betValue.stack) / 100
            exposure = -betValue.stack
          } else {
            exposure = -((betValue.volume * betValue.stack) / 100)
            pnl = betValue.stack
          }
        } else {
          if (betValue.isBack) {
            pnl = betValue.odds * betValue.stack - betValue.stack
            exposure = -1 * betValue.stack
          } else {
            pnl = betValue.stack
            exposure = -1 * (betValue.odds * betValue.stack - betValue.stack)
          }
        }
      }
    }

    return {
      pnl: parseInt(pnl.toFixed()),
      exposure: parseInt(exposure.toFixed()),
    }
  }

  const syncBetObj = (updatedObj: IBet) => {
    const calPnl = calculatePnlF(updatedObj)
    updatedObj.pnl = calPnl.pnl
    updatedObj.exposure = calPnl.exposure
    setBetObj({ ...updatedObj })
    dispatch(betPopup({ ...betValues, betData: { ...updatedObj } }))
  }

  const changeStake = (value: number) => {
    const safeValue = Number.isNaN(value) ? 0 : value
    const updatedObj = { ...betObj, stack: safeValue }
    syncBetObj(updatedObj)
  }

  const addStake = (value: number) => {
    const updatedObj = { ...betObj, stack: (betObj.stack || 0) + value }
    syncBetObj(updatedObj)
  }

  const clearStake = () => {
    const updatedObj = { ...betObj, stack: 0, pnl: 0, exposure: 0 }
    setBetObj(updatedObj)
    dispatch(betPopup({ ...betValues, betData: { ...updatedObj } }))
  }

  const setMinStake = () => {
    changeStake(100)
  }

  const setMaxStake = () => {
    const quickValues = [
      Number(stake?.value1) || 0,
      Number(stake?.value2) || 0,
      Number(stake?.value3) || 0,
      Number(stake?.value4) || 0,
      Number(stake?.value5) || 0,
      Number(stake?.value6) || 0,
      Number(stake?.value7) || 0,
      Number(stake?.value8) || 0,
      Number(stake?.value9) || 0,
      Number(stake?.value10) || 0,
    ].filter((v) => v > 0)

    const maxStake = quickValues.length ? Math.max(...quickValues) : 10000
    changeStake(maxStake)
  }

  const incrementDecrementOdds = (type: 'inc' | 'dec') => {
    const updatedObj = { ...betObj }

    if (updatedObj.oddsType === OddsType.BM || updatedObj.oddsType === OddsType.F) {
      return
    }

    const currentOdds = Number(updatedObj.odds) || 0

    if (type === 'inc') {
      updatedObj.odds = parseFloat((currentOdds + 0.01).toFixed(2))
    } else {
      updatedObj.odds = parseFloat(Math.max(1.01, currentOdds - 0.01).toFixed(2))
    }

    updatedObj.type =
      updatedObj.odds !== updatedObj.currentMarketOdds ? IBetType.UnMatch : IBetType.Match

    syncBetObj(updatedObj)
  }

  const onChangeStakeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    changeStake(parseInt(e.target.value || '0'))
  }

  const onSubmit = () => {
    dispatch(getPlaceBetAction(betObj))
  }

  const closeBetPopup = () => {
    dispatch(
      betPopup({
        ...betValues,
        isOpen: false,
        betData: { ...betValues.betData, stack: 0, pnl: 0 },
      }),
    )
  }

  const quickButtons = [
    Number(stake?.value1) || 50,
    Number(stake?.value2) || 200,
    Number(stake?.value3) || 500,
    Number(stake?.value4) || 1000,
    Number(stake?.value5) || 2000,
    Number(stake?.value6) || 5000,
    Number(stake?.value7) || 10000,
    Number(stake?.value8) || 25000,
  ]

  const maxBetLabel = (() => {
    const values = quickButtons.filter((v) => v > 0)
    return values.length ? Math.max(...values) : 10000
  })()

  if (!betValues.isOpen) return null

  return (
    <div
      style={{
        marginTop: '10px',
        width: '100%',
        background: betObj.isBack ? '#72bbef' : '#faa9c6',
        border: '2px solid #d4dbe2',
        padding: '10px',
        borderRadius: '6px',
        boxSizing: 'border-box',
        boxShadow: '0 4px 12px rgba(0,0,0,0.10)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '10px',
        }}
      >
        <div
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#102027',
          }}
        >
          {betObj.isBack ? 'Back Bet' : 'Lay Bet'}
        </div>

        <button
          type='button'
          onClick={closeBetPopup}
          style={{
            border: 'none',
            background: 'transparent',
            color: '#102027',
            fontSize: '18px',
            fontWeight: 700,
            cursor: 'pointer',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      <div
        style={{
          fontSize: '13px',
          fontWeight: 600,
          color: '#102027',
          marginBottom: '8px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {betObj.selectionName || 'Selection'}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: '#102027',
              marginBottom: '6px',
            }}
          >
            Odds
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '44px 1fr 44px',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <button
              type='button'
              onClick={() => incrementDecrementOdds('dec')}
              style={{
                height: '50px',
                border: 'none',
                background: '#45799a',
                color: '#fff',
                fontSize: '20px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              -
            </button>

            <input
              type='text'
              value={betObj.odds || ''}
              readOnly
              style={{
                height: '50px',
                border: 'none',
                background: '#fff',
                textAlign: 'center',
                fontSize: '22px',
                fontWeight: 600,
                color: '#111',
                outline: 'none',
              }}
            />

            <button
              type='button'
              onClick={() => incrementDecrementOdds('inc')}
              style={{
                height: '50px',
                border: 'none',
                background: '#45799a',
                color: '#fff',
                fontSize: '20px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              +
            </button>
          </div>
        </div>

        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '6px',
              gap: '8px',
            }}
          >
            <div
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#102027',
              }}
            >
              Stake
            </div>

            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#102027',
              }}
            >
              Max: {maxBetLabel}
            </div>
          </div>

          <input
            type='number'
            value={betObj.stack || 0}
            onChange={onChangeStakeInput}
            style={{
              width: '100%',
              height: '50px',
              border: 'none',
              background: '#fff',
              textAlign: 'center',
              fontSize: '22px',
              fontWeight: 600,
              color: '#111',
              outline: 'none',
              borderRadius: '6px',
            }}
          />
        </div>
      </div>

      <div
        style={{
          background: 'rgba(255,255,255,0.72)',
          borderRadius: '10px',
          padding: '14px',
          marginBottom: '12px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '8px',
            marginBottom: '10px',
          }}
        >
          {quickButtons.map((value, index) => (
            <button
              key={`${value}-${index}`}
              type='button'
              onClick={() => addStake(Number(value) || 0)}
              style={{
                height: '44px',
                border: 'none',
                borderRadius: '5px',
                background: '#07282c',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {value}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '8px',
          }}
        >
          <button
            type='button'
            onClick={setMinStake}
            style={{
              height: '44px',
              border: 'none',
              borderRadius: '6px',
              background: '#3ba9d4',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            MIN
          </button>

          <button
            type='button'
            onClick={setMaxStake}
            style={{
              height: '44px',
              border: 'none',
              borderRadius: '6px',
              background: '#43af59',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            MAX
          </button>

          <button
            type='button'
            style={{
              height: '44px',
              border: 'none',
              borderRadius: '6px',
              background: '#8f8f8f',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Edit
          </button>

          <button
            type='button'
            onClick={clearStake}
            style={{
              height: '44px',
              border: 'none',
              borderRadius: '6px',
              background: '#c9415c',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
        }}
      >
        <button
          type='button'
          onClick={closeBetPopup}
          style={{
            height: '60px',
            border: 'none',
            borderRadius: '8px',
            background: '#ea2326',
            color: '#fff',
            fontSize: '18px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>

        <button
          type='button'
          onClick={onSubmit}
          disabled={getPlaceBet.status === IApiStatus.Loading}
          style={{
            height: '60px',
            border: 'none',
            borderRadius: '8px',
            background: '#4fd67a',
            color: '#000',
            fontSize: '18px',
            fontWeight: 800,
            cursor: 'pointer',
            lineHeight: 1.2,
          }}
        >
          {getPlaceBet.status === IApiStatus.Loading ? (
            'Placing...'
          ) : (
            <>
              Place Bet
              <br />
              Profit: {betObj.pnl || 0}
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default React.memo(PlaceBetBox)