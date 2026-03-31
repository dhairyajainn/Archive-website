import express, { Request, Response } from 'express'
import { TodoRoutes } from './todo'
import { UserRoutes } from './user'
import { SportRoutes } from './sports'
import path from 'node:path'
import { UserStakeRoutes } from './userStake'
import { BetRoute } from './bet'
import { MatchRoutes } from './match'
import { MarketRoutes } from './market'
import { FancyRoutes } from './fancy'
import { AccountRoutes } from './account'
import Passport from '../passport/Passport'
import { AuthController } from '../controllers/AuthController'
import Http from '../middlewares/Http'
import { SportSettingsRoutes } from './sport-settings'
import { UserBookRoutes } from './book'
import { CasinoController } from '../controllers/CasinoController'
import { T10ResultRoutes } from './t10-result'
import { FancyController } from '../controllers/FancyController'
import { MatchController } from '../controllers/MatchController'
import { BetController } from '../controllers/BetController'
import SportsController from '../controllers/SportsController'
import { DepositWithdrawRoutes } from './deposit-withdraw'
// import { CallbackRoutes } from './intcasino'
import { CasCallbackController } from '../controllers/Icasino'

const router = express.Router()

const authController = new AuthController()
const casinoController = new CasinoController()
const fancyController = new FancyController()
const matchController = new MatchController()
const betController = new BetController()
const sportsController = new SportsController()

router.get('/api/t10', function (req, res) {
  const { id } = req.query
  return res.send(`<iframe src='https://alpha-n.qnsports.live/route/rih.php?id=${id}'></iframe>`)
})

// 1. PUBLIC ROUTES
router.post('/api/login', authController.login)
router.post('/api/login-admin', authController.loginAdmin)
router.post(
  '/api/public-register',
  authController.publicSignUp,
)
router.get('/api/setResult/:casinoType/:beforeResultSet?/:matchId?', casinoController.setResult)
router.get('/api/setResultByCron', casinoController.setResultByCron)
router.get('/api/setResultByTimePeriod', casinoController.setResultByTimePeriod)
router.post('/api/save-casino-match', casinoController.saveCasinoMatchData)
router.get('/api/result-fancy-no-token', fancyController.declarefancyresult)
router.get('/api/active-fancies', fancyController.activeFancies)
router.get('/api/result-fancy', fancyController.declarefancyresult)
router.get('/api/result-market-auto', fancyController.declaremarketresultAuto)
router.get('/api/result-market-fancy-auto', fancyController.setT10FancyResult)
router.get('/api/get-business-fancy-list', betController.fancybetListSelection)
router.post('/api/update-fancy-result', fancyController.updatefancyresultapi)
router.post('/api/get-balance', new CasCallbackController().getbalance)
router.post('/api/get-bet-request', new CasCallbackController().getBetrequest)
router.post('/api/get-rollback-request', new CasCallbackController().getrollback)
router.post('/api/get-win-request', new CasCallbackController().getCreditRequest)
router.get('/api/resync_bookmaker_id', sportsController.saveMatchResyncCron)

// 2. PROTECTED ROUTES (Middleware applied only below this point)
router.use('/api', Passport.authenticateJWT, Http.maintenance, [
  new UserRoutes().router,
  new TodoRoutes().router,
  new UserStakeRoutes().router,
  new BetRoute().router,
  new MatchRoutes().router,
  new MarketRoutes().router,
  new FancyRoutes().router,
  new AccountRoutes().router,
  new SportSettingsRoutes().router,
  new UserBookRoutes().router,
  new DepositWithdrawRoutes().router,
  new T10ResultRoutes().router,
  new SportRoutes().router,
])

router.get('/*', (req: Request, res: Response) => {
  return res.sendFile(path.join(__dirname, '../../public', 'index.html'))
})

export { router as routes }
