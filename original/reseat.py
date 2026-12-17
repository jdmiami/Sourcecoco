"""Rebuild only the two affected shots and replace their packets in each cut.

Run from the root with the extracted bracts workflow artifacts as argument.
Requires ffmpeg, ffprobe and PyMuPDF. Keep the previous review for its original
comparison frames, replacing only the changed seconds and opening thumbnail.
"""
from pathlib import Path
import hashlib, json, subprocess as sp, sys
import fitz

folder = Path(sys.argv[1]).resolve()
edit = folder / 'edit'
edit.mkdir(exist_ok=True)
matrix = json.loads(Path('.github/workflows/bracts.yml').read_text().split('include: ')[1].splitlines()[0])
shots = {'open': 310, 'taste': 222}
routes = Path('clips/routes.json')
graph = json.loads(routes.read_text())
starts = {p['id']:p['at'] for p in graph['master']['timeline']}
assert starts['strain-0'] - starts['open-0'] == sum(shots.values())

def run(*args):
    sp.run(['ffmpeg','-v','error','-nostdin','-y','-threads','2',*args],check=True)

def concat(parts):
    listing = edit/'takes.txt'
    listing.write_text(''.join(f"file '{p.resolve()}'\n" for p in parts))
    return ['-f','concat','-safe','0','-i',listing]

def packets(path, stream='v:0'):
    return sp.check_output(['ffprobe','-v','error','-select_streams',stream,
        '-show_packets','-show_entries','packet=data_hash','-show_data_hash','sha256',
        '-of','csv=p=0',path]).splitlines()

def assemble(key, n):
    parts = []
    cursor = 0
    for chunk in matrix:
        if chunk['clip'] != key:
            continue
        a,b = chunk['a'],chunk['b']
        part = folder/f'{key}_{a:04}.mp4'
        assert cursor == a and len(packets(part)) == b-a,part
        parts.append(part)
        cursor = b
    assert cursor == n
    out = edit/f'{key}-0.mp4'
    run(*concat(parts),'-an','-frames:v',str(n),'-pix_fmt','yuv420p','-c:v','libx264',
        '-crf','15','-maxrate','6750k','-bufsize','8100k','-preset','veryfast','-threads','2',
        '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709',
        '-g','30','-video_track_timescale','30000','-movflags','+faststart',out)
    assert len(packets(out)) == n
    return out

def patch(master, shots):
    start = starts['open-0'] - (starts['unfold'] if master.name=='curbside.mp4' else 0)
    end = start + starts['strain-0']-starts['open-0']
    head,tail = edit/'head.mp4',edit/'tail.mp4'
    run('-i',master,'-map','0:v','-frames:v',str(start),'-c','copy',head)
    run('-ss',f'{end/30:.6f}','-i',master,'-map','0:v','-c','copy',tail)
    dst = edit/master.name
    run(*concat([head,*shots,tail]),'-i',master,'-map','0:v','-map','1:a?',
        '-c','copy','-movflags','+faststart',dst)
    before,after = packets(master),packets(dst)
    assert len(before)==len(after), (master,len(before),len(after))
    assert before[:start]==after[:start] and before[end:]==after[end:],master
    assert packets(master,'a:0')==packets(dst,'a:0'),master
    print(master, start, end, 'unchanged video outside cut and identical audio',flush=True)
    return dst

def update_review():
    doc = fitz.open('review.pdf')
    def replace(page, index, key, frame, w):
        ref = page.get_image_info(xrefs=True)[index]['xref']
        still = edit/'still.jpg'
        run('-ss',str(frame/30),'-i',edit/f'{key}-0.mp4','-vf',f'scale={w}:-2',
            '-frames:v','1','-q:v','2',still)
        page.replace_image(ref,filename=str(still))
    replace(doc[0],1,'open',14,486)
    for second in range(58,75):
        key = 'open' if second*30 < starts['taste-0'] else 'taste'
        replace(doc[7+second//15],second%15,key,second*30-starts[key+'-0'],288)
    doc.save(edit/'review.pdf',garbage=4,deflate=True)
    doc.close()

if __name__=='__main__':
    clips = [assemble(key,n) for key,n in shots.items()]
    masters = [patch(Path(f'{k}.mp4'),clips) for k in ('story','journey','natural','curbside')]
    update_review()
    for clip in clips:
        record=next(c for c in graph['clips'] if c['url']==clip.name)
        record['sha256']=hashlib.sha256(clip.read_bytes()).hexdigest()
        clip.replace(Path('clips')/clip.name)
    for output in [*masters, edit/'review.pdf']:
        output.replace(output.name)
    routes.write_text(json.dumps(graph,indent=2)+'\n')
