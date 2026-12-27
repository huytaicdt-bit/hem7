const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync,spawnSync}=require('node:child_process');
const {join,dirname}=path,env=process.env;
const win=process.platform==='win32';
const sdk=env.ANDROID_HOME||env.ANDROID_SDK_ROOT||dirname(dirname(
  execFileSync(win?'where.exe':'which',['adb'],{encoding:'utf8'}).trim().split(/\r?\n/)[0]));
const tools=join(sdk,'build-tools','36.0.0');
const platform=join(sdk,'platforms','android-36','android.jar');
const run=(cmd,...args)=>execFileSync(cmd,args,{stdio:'inherit'});
const javaHome=env.JAVA_HOME||spawnSync('java',['-XshowSettings:properties','-version'],
  {encoding:'utf8'}).stderr?.match(/java\.home = (.+)/)?.[1].trim();
const jdk=cmd=>javaHome?join(javaHome,'bin',cmd):cmd;
const build=join(__dirname,'../android/build');
const key=join(os.homedir(),'.android','debug.keystore');
const apk='Hem7-Avenjer.apk';
require('./build.cjs');
fs.rmSync(build,{recursive:true,force:true});
for(const dir of ['classes','assets'])fs.mkdirSync(join(build,dir),{recursive:true});
process.chdir(build);
fs.copyFileSync('../../dist/index.html','assets/index.html');
fs.copyFileSync('../res/drawable-nodpi/hero.png','icon.png');
run(join(tools,'aapt2'),'compile','--dir','../res','-o','resources.zip');
run(join(tools,'aapt2'),'link','-I',platform,'--manifest','../AndroidManifest.xml',
  '-A','assets','-o','game.apk','resources.zip');
run(jdk('javac'),'--release','11','-classpath',platform,'-d','classes','../GameActivity.java');
run(jdk('java'),'-cp',join(tools,'lib','d8.jar'),'com.android.tools.r8.D8',
  '--min-api','29','--lib',platform,...fs.readdirSync('classes/com/hem7/avenjer').map(f=>'classes/com/hem7/avenjer/'+f));
run(jdk('jar'),'uf','game.apk','classes.dex');
run(join(tools,'zipalign'),'-f','4','game.apk','aligned.apk');
if(!fs.existsSync(key)){
  fs.mkdirSync(dirname(key),{recursive:true});
  run(jdk('keytool'),'-genkeypair','-keystore',key,'-alias','androiddebugkey',
    '-keyalg','RSA','-validity','10000','-storepass','android','-keypass','android',
    '-dname','CN=Android Debug,O=Android,C=US');
}
const sign=(...args)=>run(jdk('java'),'-jar',join(tools,'lib','apksigner.jar'),...args);
sign('sign','--ks',key,'--ks-pass','pass:android','--out',apk,'aligned.apk');
sign('verify','--verbose',apk);
console.log(join(build,apk));
