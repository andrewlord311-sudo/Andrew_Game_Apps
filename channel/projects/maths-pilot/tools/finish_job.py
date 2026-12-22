# fin.py <job starts with> <tokens>: finish one named job (team.py picks the oldest of a type)
import json,datetime,os,sys
p=os.path.expanduser('~/Projects/Andrew_Game_Apps/channel/projects/maths-pilot/usage.json');s=json.load(open(p))
a=[x for x in s['agents'] if 'tokens' not in x and x['job'].startswith(sys.argv[1])][0]
a.update(tokens=int(sys.argv[2]),result='ok',end=datetime.datetime.now().isoformat(timespec='seconds'));json.dump(s,open(p,'w'),indent=1);print(sum(x.get('tokens',0) for x in s['agents']))
