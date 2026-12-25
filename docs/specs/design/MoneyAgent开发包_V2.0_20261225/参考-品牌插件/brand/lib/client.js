
window.__ModuleLoader__.load({id:`@moneyagent/brand`,factory:require=>{var module={exports:{}};var exports=module.exports;Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});
const {jsx,jsxs}=require("react/jsx-runtime");
const NAME='MoneyAgent';
function Mark({size}){
  return jsxs('svg',{width:size,height:size,viewBox:'0 0 32 32','aria-hidden':'true','data-brand':'moneyagent',children:[
    jsx('rect',{width:32,height:32,rx:8,fill:'#0B1220'}),
    jsx('path',{d:'M8 9h5M8 13h9M8 17h5M8 21h9',stroke:'#FFFFFF',strokeWidth:1.8,strokeLinecap:'round'}),
    jsx('path',{d:'M25 12l-5 3 5 3z',fill:'#4D82FF'}),
  ]});
}
function Name(){
  return jsx('span',{style:{fontSize:18,fontWeight:600,letterSpacing:'-0.01em',lineHeight:'24px',whiteSpace:'nowrap'},children:NAME});
}
// 官方界面文字只覆盖下面这些键，其余沿用官方中文。
const BASE='zh',LANG='zh-money';
const COPY={
  'conversation':{
    'hero.headline':NAME,
    'error.sessionInUse':'当前会话已被占用，可能是另一个 MoneyAgent 正在运行，请退出后重试。',
  },
  'model':{'error.sessionInUse':'当前会话已被占用，可能是另一个 MoneyAgent 正在运行，请退出后重试。'},
  'settings.models':{
    welcomeBody:'MoneyAgent 目前是预览版，只能查询和分析，还不能下单。\n\n聊天和工具由 DeepSeek 开源的 Harness 提供。行情和分析仅供参考，请自己判断。',
  },
  'settings.account':{
    backToHarness:'返回 MoneyAgent',
    settingsSignedOutTitle:'当前未登录 DeepSeek 账号',
    settingsSignedOutDescription:'登录 DeepSeek 账号获取专属 API Key',
    quotaDescription:'DeepSeek 账号没有可用额度时，MoneyAgent 无法开始新的任务。是否前往充值？也可以稍后在“设置 → 账号与余额”里充值。',
    onboardingIntroduction:'MoneyAgent 是你的个人交易研究助手，可以查行情、看资金费率、分析走势。',
    onboardingCreditDescription:'MoneyAgent 回答问题时，会按 DeepSeek 模型的用量扣除额度。请提前添加额度，避免中途中断。',
    onboardingNoCreditDescription:'DeepSeek 账号没有可用额度时，MoneyAgent 无法开始新的任务。你可以稍后在“设置 → 账号与余额”里充值。',
    onboardingProcessDescription:'这只影响工作过程的展示方式，不影响 MoneyAgent 的能力。',
  },
};
exports.inject=['slots','locale'];
exports.apply=ctx=>{
  // 官方预留的品牌位置
  ctx.slots.inject('sidebar.brand.mark',()=>ctx.slots.inject('sidebar.brand.name',function*(){
    yield ctx.slots.register({name:'sidebar.brand.mark'},Mark);
    yield ctx.slots.register({name:'sidebar.brand.name'},Name);
  }));
  ctx.slots.inject('conversation.hero.brand.mark',()=>ctx.slots.register({name:'conversation.hero.brand.mark'},Mark));
  // 官方语言扩展：缺少的键自动回退到官方中文
  ctx.effect(()=>ctx.locale.addLanguage({id:LANG,label:'中文（MoneyAgent）',fallback:BASE}),'brand: language');
  for(const [ns,copy] of Object.entries(COPY))ctx.effect(()=>ctx.locale.register(ns,LANG,copy),'brand: '+ns);
  // 只接管中文；用户选英文等其他语言时不改动他的选择
  const follow=s=>{if(s.active===BASE)ctx.locale.setLocale(LANG);};
  ctx.on('locale/change',follow);
  follow(ctx.locale.getSnapshot());
};
return module.exports}});
