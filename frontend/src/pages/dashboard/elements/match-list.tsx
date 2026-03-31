import React from 'react'
import LMatch from '../../../models/LMatch'
import moment from 'moment'

// Helper to format match times logically
const formatMatchTime = (dateStr: string) => {
  const matchDate = moment(dateStr);
  const today = moment();
  const tomorrow = moment().add(1, 'days');
  
  let dayStr = '';
  if (matchDate.isSame(today, 'day')) {
    dayStr = 'Today';
  } else if (matchDate.isSame(tomorrow, 'day')) {
    dayStr = 'Tomorrow';
  } else {
    dayStr = matchDate.format('dddd');
  }
  
  return {
    day: dayStr,
    time: matchDate.format('h:mm A')
  };
}

interface MatchListProps {
  matchList: LMatch[];
  currentMatch: (match: LMatch) => void;
  memoOdds: (marketId: string | null) => React.ReactNode;
  sportName?: string;
  sportIcon?: string;
}

const MatchList: React.FC<MatchListProps> = ({ matchList, currentMatch, memoOdds, sportName, sportIcon }) => {

  
  // Extract values from the memoOdds fragment structure (td > button > span)
  const getOddValueFromMemo = (oddsElement: any, index: number) => {
     try {
       if (oddsElement?.props?.children) {
         const td = oddsElement.props.children[index];
         if (td?.props?.children) {
           const button = td.props.children;
           if (button?.props?.children) {
             const span = button.props.children;
             if (span?.props?.children !== undefined) {
                return span.props.children;
             }
           }
         }
       }
     } catch (e) {
       console.error("Error extracting odd value", e);
     }
     return '-';
  };

  return (
    <div className='match-list-main-container' style={{ background: '#fff' }}>
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 15px',
        borderBottom: '1px solid #222',
        background: '#fff',
        fontWeight: 'bold',
        minWidth: '700px',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', flex: '1' }}>
          <img src={sportIcon || 'https://www.reddy888.com/assets/cricket-icon-utIDTbmH.svg'} style={{width: 20}} alt={sportName || 'Cricket'} />
          {sportName || 'Cricket'}
        </div>
        <div style={{ display: 'flex', gap: '8px', fontSize: '13px', alignItems: 'center', fontWeight: '600' }}>
          <button className='header-pill-btn'>+ Live</button>
          <button className='header-pill-btn'>+ Virtual</button>
          <button className='header-pill-btn'>+ Premium</button>
        </div>
      </div>

      {/* Sub Header (1 X 2 labels) */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid #222',
        background: '#fff',
        minWidth: '700px'
      }}>
         <div style={{ width: '130px', padding: '5px' }}></div>
         <div style={{ flex: '1', padding: '5px' }}></div>
         <div style={{ flex: '1.5', display: 'flex', fontSize: '13px', fontWeight: 'bold' }}>
           <div style={{flex: 1, textAlign: 'center', padding: '4px 0'}}>1</div>
           <div style={{flex: 1, textAlign: 'center', padding: '4px 0'}}>X</div>
           <div style={{flex: 1, textAlign: 'center', padding: '4px 0'}}>2</div>
         </div>
      </div>

      {/* Match Rows */}
      <div className='match-list-rows' style={{ minWidth: '700px', overflowX: 'auto' }}>
        {matchList.map((match: LMatch) => {
          const marketId = match?.markets && match?.markets?.length > 0 ? match?.markets[0].marketId : null;
          const isLive = new Date(match.matchDateTime).getTime() < new Date().getTime();
          const { day, time } = formatMatchTime(match.matchDateTime);
          
          let teamName1 = match.name;
          let teamName2 = '';
          if (match.name.includes(' v ')) {
             const parts = match.name.split(' v ');
             teamName1 = parts[0];
             teamName2 = parts[1];
          }

          const oddsElement = memoOdds(marketId);
          const odd0 = getOddValueFromMemo(oddsElement, 0);
          const odd1 = getOddValueFromMemo(oddsElement, 1);
          const odd2 = getOddValueFromMemo(oddsElement, 2);
          const odd3 = getOddValueFromMemo(oddsElement, 3);
          const odd4 = getOddValueFromMemo(oddsElement, 4);
          const odd5 = getOddValueFromMemo(oddsElement, 5);

          return (
            <div 
              key={match.matchId}
              onClick={() => currentMatch(match)}
              style={{
                display: 'flex',
                borderBottom: '1px solid #e1e1e1',
                cursor: 'pointer',
                background: '#fff',
                minHeight: '48px'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f9f9f9' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#fff' }}
            >
              {/* Left Column: Date / Time / Live */}
              <div style={{
                width: '130px',
                padding: '4px 10px',
                display: 'flex',
                alignItems: 'center',
                borderRight: '1px solid #f2f2f2',
                fontSize: '11px',
                color: '#3ea25e',
                flexDirection: 'column',
                justifyContent: 'center',
                lineHeight: '1.2'
              }}>
                 <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', width: '100%'}}>
                   <span style={{fontWeight: '600'}}>{day}</span>
                   {isLive && (
                     <span className='live-badge-blink'>LIVE</span>
                   )}
                 </div>
                 <div style={{color: '#888', width: '100%', textAlign: 'center'}}>{time}</div>
              </div>

              {/* Middle Column: Teams and Icons */}
              <div style={{
                flex: '1',
                padding: '4px 15px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{
                  fontSize: '13px',
                  fontWeight: '700',
                  color: '#111',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0px'
                }}>
                  {teamName2 ? (
                    <>
                      <div>{teamName1}</div>
                      <div>{teamName2}</div>
                    </>
                  ) : (
                    <div>{match.name}</div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span className='match-icon blue-icon'>MO</span>
                  {match.isBookMaker && <span className='match-icon grey-icon'>BM</span>}
                  {match.isFancy && <span className='match-icon blue-icon'>F</span>}
                  {match.isT10 && <span className='match-icon grey-icon'>T</span>}
                  <i className="fas fa-play-square" style={{color: '#52b752', fontSize: '15px'}}></i>
                </div>
              </div>

              {/* Right Column: Odds grid */}
              <div style={{
                flex: '1.5',
                display: 'flex'
              }}>
                <div className='odd-box back-odd'>{odd0 !== '-' ? <div className='odd-val'>{odd0}</div> : '-'}</div>
                <div className='odd-box lay-odd'>{odd1 !== '-' ? <div className='odd-val'>{odd1}</div> : '-'}</div>
                <div className='odd-box separator'></div>
                <div className='odd-box back-odd'>{odd2 !== '-' ? <div className='odd-val'>{odd2}</div> : '-'}</div>
                <div className='odd-box lay-odd'>{odd3 !== '-' ? <div className='odd-val'>{odd3}</div> : '-'}</div>
                <div className='odd-box separator'></div>
                <div className='odd-box back-odd'>{odd4 !== '-' ? <div className='odd-val'>{odd4}</div> : '-'}</div>
                <div className='odd-box lay-odd'>{odd5 !== '-' ? <div className='odd-val'>{odd5}</div> : '-'}</div>
              </div>

            </div>
          )
        })}
      </div>

      <style>{`
        .odd-box {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-left: 2px solid #fff;
          font-weight: 700;
          font-size: 14.5px;
          cursor: pointer;
          color: #111;
          transition: 0.2s;
        }
        .odd-box.separator {
          flex: 0 0 2px;
          border: none;
          background: #fff;
          padding: 0;
        }
        .odd-box:hover:not(.separator) {
          filter: brightness(0.95);
        }
        .odd-val {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .odd-val::after {
          content: '-';
          font-size: 10px;
          font-weight: 600;
          color: #444;
          margin-top: 2px;
        }
        .back-odd { background: #9bc3fb; }
        .lay-odd { background: #fac9d1; }
        
        .match-icon {
          font-size: 10px;
          padding: 1px 4px;
          border-radius: 2px;
          color: #fff;
          font-weight: bold;
        }
        .match-icon.blue-icon { background: #4b6279; }
        .match-icon.grey-icon { background: #688094; }

        .header-pill-btn {
          border: 1px solid #222;
          background: #fff;
          border-radius: 20px;
          padding: 4px 12px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          color: #222;
          transition: background 0.2s;
        }
        .header-pill-btn:hover {
          background: #f0f0f0;
        }

        @keyframes blink-animation {
          0% { opacity: 1; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }
        .live-badge-blink {
          background: #ff5454;
          color: #fff;
          font-size: 9px;
          padding: 2px 4px;
          border-radius: 2px;
          font-weight: 700;
          letter-spacing: 0.5px;
          animation: blink-animation 1s infinite;
        }
      `}</style>
    </div>
  )
}

export default MatchList