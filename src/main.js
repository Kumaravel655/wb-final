// One bundle for every page: the single site stylesheet, the original behaviour, then motion.
import './styles/site.css';
import './legacy/site.js';
import { initMotion } from './motion/index.js';
import { initWho } from './who.js';
import { initNav } from './nav.js';
import { initEnquiry } from './enquiry.js';
import { initAnalytics } from './analytics.js';
import { initInsights } from './insights.js';
import { initMsmeClass } from './msme-class.js';

initAnalytics();
initNav();
initEnquiry();
initInsights();
initMsmeClass();
// Before motion: reveals must only see the card that is showing.
initWho();
initMotion();
