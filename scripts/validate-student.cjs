const {execFileSync}=require('child_process');const YAML=require('yaml'),assert=require('assert');
const chart=process.argv[2]||'build/student-chart';const helm=process.env.HELM||'helm';
function run(args){return execFileSync(helm,args,{encoding:'utf8'});}
function render(release,env,extra=[]){return YAML.parseAllDocuments(run(['template',release,chart,'-f',chart+'/values-'+env+'.yaml',...extra])).map(d=>{assert.equal(d.errors.length,0);return d.toJSON();}).filter(Boolean);}
for(const [env,r,c,m] of [['dev',1,'100m','128Mi'],['prod',3,'500m','512Mi']]){
 console.log(run(['lint',chart,'--strict','-f',chart+'/values-'+env+'.yaml']));
 const docs=render('challenge',env),d=docs.find(x=>x.kind==='Deployment'),s=docs.find(x=>x.kind==='Service');assert(d&&s);
 assert.equal(d.spec.replicas,r);const container=d.spec.template.spec.containers[0];assert.equal(container.image,'nginx:1.28.0-alpine');assert.equal(container.resources.requests.cpu,c);assert.equal(container.resources.requests.memory,m);
 for(const [k,v] of Object.entries(s.spec.selector))assert.equal(d.spec.template.metadata.labels[k],v);
 for(const [k,v] of Object.entries(d.spec.selector.matchLabels))assert.equal(d.spec.template.metadata.labels[k],v);
 assert.equal(s.spec.ports[0].targetPort,'http');assert(container.ports.some(p=>p.name==='http'&&p.containerPort===80));
 const other=render('another',env);assert.notEqual(other.find(x=>x.kind==='Deployment').metadata.name,d.metadata.name);
 assert.notDeepEqual(other.find(x=>x.kind==='Service').spec.selector,s.spec.selector);
 const overridden=render('challenge',env,['--set','replicaCount=2','--set-string','image.tag=override-test']);
 assert.equal(overridden.find(x=>x.kind==='Deployment').spec.replicas,2);
 assert.equal(overridden.find(x=>x.kind==='Deployment').spec.template.spec.containers[0].image,'nginx:override-test');
 console.log(env+': parameterization, environment and selector checks passed');
}
console.log('Core offline checks passed. Run the separate cluster checklist.');
