"""Build Music Atlas v0.1 using only the Python standard library."""
from pathlib import Path
import sys
src=Path(__file__).resolve().parent
def read(name):return (src/name).read_text(encoding='utf-8').strip()
def card(title,side,no,label):
 return read('card.html').replace('@kind',title.lower()).replace('@title',title).replace('@side',side).replace('@no',str(no)).replace('@label',label)
def page():
 s=read('shell.html')
 scripts=['common','stations','genres','player','navigation']
 for key,content in {
  'APP':'\n\n'.join(read('scripts/'+f+'.js') for f in scripts),
  'PLAYER_CSS':read('styles/player.css'),
  'ATLAS_CSS':read('styles/atlas.css'),
  'PLAYER':read('player.html'),
  'MARK':read('mark.svg'),
  'JAZZ_CARD':card('Jazz','A',1,'재즈'),
  'CLASSIC_CARD':card('Classic','B',2,'클래식'),
  'HLS':read('vendor/hls.light.js')
 }.items():
  marker='<!-- '+key+' -->'
  assert s.count(marker)==1
  s=s.replace(marker,content)
 return s+'\n'
if __name__=='__main__':
 target=Path(sys.argv[1]) if len(sys.argv)>1 else src.parent/'index.html'
 target.parent.mkdir(parents=True,exist_ok=True)
 target.write_text(page(),encoding='utf-8',newline='\n')
 print('Built',target)
