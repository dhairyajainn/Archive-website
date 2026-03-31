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
    dayStr = matchDate.format('ddd');
  }
  
  return {
    day: dayStr,
    time: matchDate.format('h:mm A')
  };
}

interface MatchListMobileProps {
  matchList: LMatch[];
  currentMatch: (match: LMatch) => void;
  memoOdds: (marketId: string | null) => React.ReactNode;
  sportName?: string;
  sportIcon?: string;
}

const MatchListMobile: React.FC<MatchListMobileProps> = ({ matchList, currentMatch, memoOdds, sportName, sportIcon }) => {

  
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
       // Silent fail for odds extraction
     }
     return '-';
  };

  return (
    <div className='mobile-match-list-container' style={{ background: '#fff', overflow: 'hidden' }}>
      
      {/* Search Bar matching Desktop */}
      <div style={{ padding: '8px' }}>
        <input 
          placeholder="Search Events" 
          style={{ 
            width: '100%', 
            borderRadius: '50px', 
            border: '1px solid #ddd', 
            padding: '6px 15px',
            fontSize: '14px',
            outline: 'none'
          }} 
        />
      </div>

      {/* Sport Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '8px 12px',
        borderBottom: '1px solid #eee',
        background: '#fff',
        fontWeight: 'bold',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
          <img src={sportIcon || 'https://www.reddy888.com/assets/cricket-icon-utIDTbmH.svg'} style={{width: 18}} alt={sportName || 'Cricket'} />
          {sportName || 'Cricket'}
        </div>
        <div style={{ display: 'flex', gap: '4px', fontSize: '11px' }}>
          <button className='m-header-pill'>+ Live</button>
          <button className='m-header-pill'>+ Virtual</button>
        </div>
      </div>

      {/* Sub Header for Odds */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        background: '#f8f8f8',
        fontSize: '12px',
        fontWeight: 'bold',
        borderBottom: '1px solid #eee'
      }}>
         <div style={{ width: '80px' }}></div>
         <div style={{ flex: '1' }}></div>
         <div style={{ flex: '1.2', display: 'flex' }}>
           <div style={{flex: 1, textAlign: 'center', padding: '4px 0'}}>1</div>
           <div style={{flex: 1, textAlign: 'center', padding: '4px 0'}}>X</div>
           <div style={{flex: 1, textAlign: 'center', padding: '4px 0'}}>2</div>
         </div>
      </div>

      {/* Match Rows */}
      <div className='match-list-rows'>
        {matchList.length > 0 ? matchList.map((match: LMatch) => {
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
                borderBottom: '1px solid #eee',
                background: '#fff',
                minHeight: '45px',
                alignItems: 'stretch'
              }}
            >
              {/* Left: Date/Time */}
              <div style={{
                width: '80px',
                padding: '4px 4px',
                display: 'flex',
                alignItems: 'center',
                borderRight: '1px solid #f2f2f2',
                fontSize: '10px',
                color: '#3ea25e',
                flexDirection: 'column',
                justifyContent: 'center',
                textAlign: 'center'
              }}>
                 <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px'}}>
                   <span style={{fontWeight: '700'}}>{day}</span>
                 </div>
                 <div style={{color: '#888'}}>{time}</div>
                 {isLive && (
                   <span className='m-live-badge'>LIVE</span>
                 )}
              </div>

              {/* Middle: Teams/Icons */}
              <div style={{
                flex: '1',
                padding: '4px 10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                minWidth: 0
              }}>
                <div style={{
                  fontSize: '11.5px',
                  fontWeight: '700',
                  color: '#111',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {teamName1}
                </div>
                <div style={{
                  fontSize: '11.5px',
                  fontWeight: '700',
                  color: '#111',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {teamName2 || ''}
                </div>
                <div style={{ display: 'flex', gap: '3px', marginTop: '3px', alignItems: 'center' }}>
                  <span className='m-icon'>MO</span>
                  {match.isFancy && <span className='m-icon'>F</span>}
                  <i className="fas fa-play-circle" style={{color: '#52b752', fontSize: '13px'}}></i>
                </div>
              </div>

              {/* Right: Odds */}
              <div style={{
                flex: '1.2',
                display: 'flex'
              }}>
                <div className='m-odd back'>{odd0 !== '-' ? odd0 : '-'}</div>
                <div className='m-odd lay'>{odd1 !== '-' ? odd1 : '-'}</div>
                <div className='m-odd back'>{odd2 !== '-' ? odd2 : '-'}</div>
                <div className='m-odd lay'>{odd3 !== '-' ? odd3 : '-'}</div>
                <div className='m-odd back'>{odd4 !== '-' ? odd4 : '-'}</div>
                <div className='m-odd lay'>{odd5 !== '-' ? odd5 : '-'}</div>
              </div>

            </div>
          )
        }) : (
          <div style={{padding: '20px', textAlign: 'center', color: '#999'}}>No matches available</div>
        )}
      </div>

      <style>{`
        .m-odd {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 11px;
          border-left: 1px solid #fff;
          color: #111;
        }
        .m-odd.back { background: #b0d4ff; }
        .m-odd.lay { background: #ffcfd6; }
        
        .m-icon {
          font-size: 9px;
          padding: 1px 3px;
          border-radius: 2px;
          color: #fff;
          background: #4b6279;
          font-weight: bold;
        }
        .m-header-pill {
          border: 1px solid #ddd;
          background: #fff;
          border-radius: 12px;
          padding: 2px 8px;
          font-size: 10px;
          font-weight: 600;
        }
        .m-live-badge {
          background: #ff4444;
          color: #white;
          padding: 1px 4px;
          font-size: 8px;
          border-radius: 2px;
          font-weight: 800;
          color: #fff;
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
}

export default React.memo(MatchListMobile);

