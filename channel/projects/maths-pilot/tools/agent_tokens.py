import json,sys
# last request's context size + output: same measure as subagent_tokens
u=None
for l in open(sys.argv[1]):
    try:
        x=json.loads(l).get('message',{}).get('usage')
        if x and sum(x.get(k,0) or 0 for k in('input_tokens','cache_read_input_tokens','cache_creation_input_tokens')): u=x
    except Exception: pass
print(u and sum(u.get(k,0) or 0 for k in('input_tokens','cache_read_input_tokens','cache_creation_input_tokens','output_tokens')))
