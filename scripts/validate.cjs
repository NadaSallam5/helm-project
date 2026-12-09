const {execFileSync}=require('child_process');
const fs=require('fs'),assert=require('assert'),YAML=require('yaml');
const helm=process.env.HELM || 'helm';
const chart=process.argv[2] || 'charts/future-web';
function run(args){return execFileSync(helm,args,{encoding:'utf8'});}
for(const env of ['dev','test','prod']){
 const values=chart+'/values-'+env+'.yaml';
 if(!fs.existsSync(values)) {if(env==='test' && chart.includes('starter'))continue;throw Error('Missing '+values);}
 console.log(run(['lint',chart,'--strict','-f',values]));
 const output=run(['template','check',chart,'-n','fm-check','-f',values,'--kube-version','1.34.0']);
 const docs=YAML.parseAllDocuments(output).map(d=>{if(d.errors.length)throw d.errors[0];return d.toJSON();}).filter(Boolean);
 const dep=docs.find(d=>d.kind==='Deployment');const svc=docs.find(d=>d.kind==='Service');
 assert(dep && svc,'Deployment and Service required');
 for(const [k,v] of Object.entries(dep.spec.selector.matchLabels))assert.equal(dep.spec.template.metadata.labels[k],v,'Pod selector');
 for(const [k,v] of Object.entries(svc.spec.selector))assert.equal(dep.spec.template.metadata.labels[k],v,'Service selector');
 const cpu={dev:'100m',test:'200m',prod:'500m'}[env];
 const mem={dev:'128Mi',test:'256Mi',prod:'512Mi'}[env];
 assert.equal(dep.spec.template.spec.containers[0].resources.requests.cpu,cpu);
 assert.equal(dep.spec.template.spec.containers[0].resources.requests.memory,mem);
 if(env==='prod' && !chart.includes('starter')){assert(!('replicas' in dep.spec),'HPA must own replicas');assert(docs.some(d=>d.kind==='HorizontalPodAutoscaler'));}
 else assert.equal(dep.spec.replicas,{dev:1,test:2,prod:3}[env]);
 fs.mkdirSync('build',{recursive:true});fs.writeFileSync('build/'+env+'.yaml',output);
 console.log(env+': lint, YAML parse, selectors and environment assertions passed');
}
if(!chart.includes('starter')) {
 const out=run(['template','check',chart,'--set','ingress.enabled=true','--set','env.DEMO=hello']);
 assert(YAML.parseAllDocuments(out).some(d=>d.toJSON()?.kind==='Ingress'));
 assert(out.includes('name: DEMO'));
}
console.log('Offline checks passed. These are not Kubernetes API or cluster tests.');
