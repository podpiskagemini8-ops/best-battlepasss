import React, { useState } from 'react';
import { 
  Lock, 
  Check, 
  Sword, 
  Shield, 
  Coins, 
  Shirt, 
  Crosshair, 
  Zap,
  Target
} from 'lucide-react';
import gabrielAsset from './asset.png';

// Types
interface BattlePassItem {
  id: string;
  level: number;
  name: string;
  type: 'weapon' | 'currency' | 'skin' | 'gear';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: any;
  premium: boolean;
}

// Mock Data
const BATTLE_PASS_ITEMS: BattlePassItem[] = [
  { id: '1', level: 1, name: 'Sawn-off Shotgun', type: 'weapon', rarity: 'rare', icon: Crosshair, premium: true },
  { id: '2', level: 1, name: 'Basic Sniper', type: 'weapon', rarity: 'common', icon: Target, premium: false },
  { id: '3', level: 2, name: 'Ronin Silhouette', type: 'skin', rarity: 'epic', icon: Sword, premium: true },
  { id: '4', level: 2, name: 'Mercenary Outfit', type: 'skin', rarity: 'rare', icon: Shield, premium: false },
  { id: '5', level: 3, name: 'Leather Jacket', type: 'gear', rarity: 'rare', icon: Shirt, premium: true },
  { id: '6', level: 3, name: 'Executive Suit', type: 'gear', rarity: 'common', icon: Shirt, premium: false },
  { id: '7', level: 4, name: 'Assault Rifle', type: 'weapon', rarity: 'epic', icon: Crosshair, premium: true },
  { id: '8', level: 4, name: 'Standard SMG', type: 'weapon', rarity: 'rare', icon: Crosshair, premium: false },
  { id: '9', level: 5, name: '500 Black Credits', type: 'currency', rarity: 'epic', icon: Coins, premium: true },
  { id: '10', level: 5, name: '100 Credits', type: 'currency', rarity: 'common', icon: Coins, premium: false },
  { id: '11', level: 6, name: 'Tactical AR', type: 'weapon', rarity: 'legendary', icon: Crosshair, premium: true },
  { id: '12', level: 6, name: 'Stalker Silhouette', type: 'skin', rarity: 'epic', icon: Target, premium: false },
];

export default function App() {
  const [userName, setUserName] = useState('GUEST PLAYER');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [userXP, setUserXP] = useState(0);
  const [maxXP, setMaxXP] = useState(2000);
  const [claimedRewards, setClaimedRewards] = useState<string[]>([]);
  
  const levels = [1, 2, 3, 4, 5, 6];

  // Gmod Integration Listener
  React.useEffect(() => {
    // Define the global function for Gmod engine
    (window as any).updateGmodData = (name: string, level: number, xp: number, mXp: number, claimedIds: string[]) => {
      if (name) setUserName(name);
      if (typeof level === 'number') setCurrentLevel(level);
      if (typeof xp === 'number') setUserXP(xp);
      if (typeof mXp === 'number') setMaxXP(mXp);
      if (Array.isArray(claimedIds)) setClaimedRewards(claimedIds);
    };

    // Cleanup: not strictly necessary for Gmod but good practice
    return () => {
      delete (window as any).updateGmodData;
    };
  }, []);

  const handleLevelUp = () => {
    // This is for testing in browser or integration with Gmod Lua
    if ((window as any).buyBattlePassLevel) {
       (window as any).buyBattlePassLevel();
    } else {
      if (currentLevel < 6) {
        setCurrentLevel(currentLevel + 1);
        setUserXP(0);
      }
    }
  };

  return (
    <div className="bp-container">
      <div className="bg-decor">
        <div className="bg-red-top"></div>
        <div className="bg-slash"></div>
      </div>

      <div className="bp-content">
        <div className="layout-grid">
          {/* Left Side: Progress & Info */}
          <div className="main-track">
            <header className="bp-header">
              <div className="player-nick">{userName}</div>
              <h1 className="bp-title">
                <span className="title-black">BLACKOUT</span><br />
                <span className="title-white">BATTLE PASS</span>
              </h1>
              <div className="season-label">Season 01: THE DARKENING</div>
            </header>

            <div className="timeline-section">
              <div className="timeline-labels top">PREMIUM REWARDS</div>
              
              <div className="reward-track">
                {/* Horizontal Progress Line */}
                <div className="timeline-base">
                  <div 
                    className="timeline-progress" 
                    style={{ width: (currentLevel / 6) * 100 + '%' }}
                  ></div>
                </div>

                <div className="reward-grid">
                  {levels.map((level) => (
                    <div key={level} className="reward-column">
                      <RewardCard 
                        item={BATTLE_PASS_ITEMS.find(i => i.level === level && i.premium)!} 
                        isUnlocked={level <= currentLevel}
                        isClaimed={claimedRewards.includes(BATTLE_PASS_ITEMS.find(i => i.level === level && i.premium)?.id || '')}
                        isActive={level === currentLevel}
                      />
                      
                      <div className="level-marker">
                        <div className={`level-dot ${level <= currentLevel ? 'active' : ''}`}></div>
                        <div className="level-number">{level}</div>
                      </div>

                      <RewardCard 
                        item={BATTLE_PASS_ITEMS.find(i => i.level === level && !i.premium)!} 
                        isUnlocked={level <= currentLevel}
                        isClaimed={claimedRewards.includes(BATTLE_PASS_ITEMS.find(i => i.level === level && !i.premium)?.id || '')}
                        isActive={level === currentLevel}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="timeline-labels bottom">FREE REWARDS</div>
            </div>

            <footer className="bp-footer">
              <div className="xp-container">
                <div className="xp-info">
                  <div className="lvl-badge">
                    <Zap size={18} />
                    <span>LEVEL {currentLevel}</span>
                  </div>
                  <div className="xp-text">{userXP} / {maxXP} XP</div>
                </div>
                <div className="xp-bar-bg">
                  <div className="xp-bar-fill" style={{ width: (userXP/maxXP)*100 + '%' }}></div>
                </div>
              </div>
              <button className="boost-btn" onClick={handleLevelUp}>
                BOOST PROGRESS (100,000$) <span>➔</span>
              </button>
            </footer>
          </div>

          {/* Right Side: Portrait (Gabriel) */}
          <div className="portrait-container">
            <div className="gabriel-circle"></div>
            <img src={gabrielAsset} className="gabriel-img" alt="Gabriel" />
            <div className="reward-tag">
              <div className="tag-name">GABRIEL - FINAL REWARD</div>
              <div className="tag-desc">TIER 50 LEGENDARY JOB</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RewardCard({ item, isUnlocked, isClaimed, isActive }: { item: BattlePassItem, isUnlocked: boolean, isClaimed: boolean, isActive: boolean }) {
  const Icon = item.icon;
  
  return (
    <div className={`reward-card ${item.premium ? 'premium' : 'free'} ${!isUnlocked ? 'locked' : ''} ${isActive ? 'active-card' : ''}`}>
      <div className="rarity-badge" style={{ color: getRarityColor(item.rarity) }}></div>
      
      {item.premium && <div className="premium-star">★</div>}
      {!isUnlocked && <div className="lock-icon"><Lock size={16} /></div>}
      {isClaimed && <div className="check-icon"><Check size={12} /></div>}

      <div className="icon-box">
        <Icon size={28} />
      </div>
      
      <div className="card-info">
        <div className="card-type">{item.type}</div>
        <div className="card-name">{item.name}</div>
      </div>
    </div>
  );
}

function getRarityColor(rarity: string) {
  switch(rarity) {
    case 'legendary': return '#FFD700';
    case 'epic': return '#A335EE';
    case 'rare': return '#0070DD';
    default: return '#FFFFFF';
  }
}
