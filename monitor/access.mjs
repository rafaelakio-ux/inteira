// Server only. Read activation, payment and current revision from trusted storage.
// Check again in the worker before sending an ad to a provider.
const week=7*24*3600*1000
export function access({activatedAt,paidUntil},now=Date.now()){
 if(Number.isSafeInteger(paidUntil)&&paidUntil>now)return 'paid'
 if(!Number.isSafeInteger(activatedAt)||activatedAt>now)return 'setup'
 return now<activatedAt+week?'trial':'expired'
}
export function canQueue(account,version,approval,now=Date.now()){
 return ['trial','paid'].includes(access(account,now)) &&
 !!account.id && account.id===version.company && approval?.company===account.id &&
 !!version.id && version.id===approval.revision && approval.revoked===false &&
 !!approval.authorizedBy && !!version.adAccount && version.adAccount===account.adAccount &&
 Number.isSafeInteger(version.totalCents)&&version.totalCents>0 &&
 version.totalCents<=account.spendLimitCents && account.connected===true
}
