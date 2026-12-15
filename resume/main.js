const $=s=>document.querySelector(s)
const icons=[
'M4 33h32M7 29V16h6v13m4 0V10h6v19m4 0V4h6v25',
'M3 14 20 5l17 9-17 9zM3 20l17 9 17-9M3 26l17 9 17-9',
'M2 15 20 6l18 9-18 9zM9 19v9q11 8 22 0v-9M37 16v13',
'M5 8h30v21H5zM2 33h36M16 14l10 5-10 5z']
const items=[
[['3Bet Labs','基金出资人（LP）','我创办了 3Bet Labs，团队以有限合伙人（LP）的身份参与基金投资。','团队也研究链上交易和借贷协议清算。在交易最活跃时，3Bet 占 Oasis Network 当日交易量的 40%。'],['3Bet Labs','Limited partner','I founded 3Bet Labs, which invests in funds as a limited partner.','Our team also works on on-chain trading and lending liquidations. At its peak, 3Bet accounted for 40% of daily trading volume on Oasis Network.']],
[['YuzuSwap','首月锁仓量 1.8 亿美元','我创办了 YuzuSwap。Oasis 智能合约平台上线前，我们就与基金会一起调试开发工具，随后推出了网络上的首个应用。','这家去中心化交易所在一个月内从零增长到 1.8 亿美元锁仓量，累计促成 13 亿美元交易。'],['YuzuSwap','$180M TVL in month one','I founded YuzuSwap. We worked with the Oasis Foundation to debug developer tools before the smart contract platform went live and launched its first app.','The exchange grew to $180M in total value locked in a month and facilitated $1.3B in cumulative trades.']],
[['清华大学 · 杜克大学','数理基础与定量营销研究','2002 – 2006　清华大学｜理科实验班学士，主修数学与物理。曾获全国数学、物理和化学奥林匹克竞赛一等奖。','2006 – 2007　杜克大学富卡商学院｜获学院奖学金，进入市场营销博士项目，师从 Wagner Kamakura，研究建模、数据挖掘与定量分析，后主动离开项目，未取得博士学位。'],['Tsinghua & Duke','Mathematics, physics and marketing','2002 – 2006 · Tsinghua University. BS in the Academic Talent Program, focusing on mathematics and physics. First prizes in national mathematics, physics and chemistry Olympiads.','2006 – 2007 · Duke University, Fuqua School of Business. As a fellowship recipient in the marketing PhD program, I studied modeling, data mining and quantitative analysis under Wagner Kamakura. I left the program before completing the degree.']],
[['开心消消乐','移动端日活跃用户 6,000 万','作为乐元素创始团队成员，我推动公司从社交游戏和网页游戏转向手游，参与《开心消消乐》的开发与发行。','游戏的移动端日活跃用户达到 6,000 万，PC 端日活跃用户达到 3,000 万。'],['Ani Pop','60M daily mobile users','As a founding team member at Happy Elements, I helped shift our focus from social and browser games to mobile and worked on development and publishing for Ani Pop.','The game reached 60 million daily active users on mobile and 30 million on PC.']]]
const timeline=[
['2021 – 2025','3Bet Labs · YuzuSwap','创始人','Founder','2021 年先后创办 3Bet Labs 和 YuzuSwap。2022 年 7 月至 2025 年 3 月带领 League of Thrones 团队。','Founded 3Bet Labs and YuzuSwap in 2021. Led League of Thrones from July 2022 through March 2025.'],
['2018 – 2021','Krypton · Zyro.finance','联合创始人 / 创始人','Co-founder / Founder','把 Krypton 游戏平台从零做到 150 万用户，推动游戏支持 20 种语言。随后在 Zilliqa 上推出首个 DeFi 协议 Zyro。','Grew Krypton to 1.5M users and localized games into 20 languages. Later launched Zyro, the first DeFi protocol on Zilliqa.'],
['2015 – 2018','Come Plus · TapEnjoy · Jelly Entertainment','运营、战略顾问与投资','Operations, advisory and investing','担任 Come Plus 首席运营官，负责《Armor Blade》开发。随后担任 TapEnjoy CEO 顾问、Jelly 执行副总裁和 JCapital 管理合伙人。','Oversaw Armor Blade as COO of Come Plus, then advised the CEO of TapEnjoy and served as EVP of Jelly Entertainment and managing partner at JCapital.'],
['2009 – 2014','Happy Elements','创始团队成员、企业发展与战略副总裁','Founding team, VP of Corporate Development & Strategy','从零搭建商务和全球运营部门，带领来自 16 个国家的 40 人团队，在超过 15 个平台上运营游戏。','Built the business development and global operations departments. Led 40 people from 16 countries operating games on more than 15 platforms.'],
['2007 – 2009','letsbeijing.com · Coupon Hut · Baidu','联合创始人 / 高级产品经理','Co-founder / Senior Product Manager','先后参与创办旅游和精准营销公司，后加入百度，参与凤巢广告展示与计费机制设计。','Co-founded travel and targeted marketing startups, then joined Baidu to work on ad display and pricing for its Fengchao search platform.'],
]
let en=false
function render(){
document.documentElement.lang=en?'en':'zh-CN'
$('#lang').innerHTML=en?'EN / 中':'中 / EN'
document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.zh??=e.innerHTML;e.innerHTML=en?e.dataset.en:e.dataset.zh})
$('#projects').innerHTML=items.map((item,i)=>{
const [title,desc]=item[+en]
return '<button aria-haspopup="dialog"><svg width="38" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="'+icons[i]+'"/></svg><strong>'+title+'</strong><span>'+desc+'</span></button>'
}).join('')
const dialog=$('dialog')
document.querySelectorAll('#projects button').forEach((btn,i)=>btn.onclick=()=>{
const [title,desc,a,b]=items[i][+en]
$('#detail').innerHTML=(i===3?'<img src="island.png" alt="">':'')+'<h2 id="title">'+title+'</h2><h3>'+desc+'</h3><p>'+a+'</p><p>'+b+'</p>'
dialog.showModal()
})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('#history').innerHTML=timeline.map(([year,title,z,e,a,b],i)=>'<details '+''+'><summary><time>'+year+'</time><div>'+title+'<b>'+(en?e:z)+'</b></div></summary><p>'+(en?b:a)+'</p></details>').join('')
}
render()
$('#lang').onclick=()=>{en=!en;render()}
$('nav').onclick=e=>$('#menu').setAttribute('aria-expanded',$('#links').classList.toggle('open',e.target.id==='menu'&&!$('#links').classList.contains('open')))
