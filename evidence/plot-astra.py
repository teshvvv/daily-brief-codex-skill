"""Run with Python 3 and Matplotlib to refresh the two timing panels."""
from pathlib import Path
from statistics import mean, median
import json
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
root = Path(__file__).parent
rows = json.loads((root/'astra-results.json').read_text())
colors = {'Light':'#08756c','High':'#4652a5','Ultra':'#ad491e'}
fig, (a,b) = plt.subplots(1,2,figsize=(12,5))
fig.subplots_adjust(left=.08,right=.96,bottom=.18,top=.73,wspace=.28)
fig.text(.055,.88,'The last run in each round was the fastest',fontsize=21,weight='bold',color='#14332f')
fig.text(.055,.81,'GPT-6.3 Astra   /   One fictional inbox   /   Nine participant-timed responses',fontsize=12,color='#405957')
for ax,title in [(a,'Median seconds by effort'),(b,'Seconds in reported run order')]:
    ax.set_title(title,loc='left',pad=10,weight='bold')
    ax.set_axisbelow(True)
    ax.spines[:].set_visible(False)
    ax.tick_params(length=0,pad=6)
for i,(name,color) in enumerate(colors.items()):
    times=[r['ms']/1000 for r in rows if r['effort']==name]
    print(name,mean(times),median(times),min(times),max(times))
    a.barh(i,median(times),color=color,height=.46)
    a.text(median(times)+.22,i,f'{median(times):.2f}',va='center',weight='bold')
a.set(yticks=range(3),yticklabels=list(colors),xlim=(0,15),xticks=range(0,16,3))
a.invert_yaxis()
a.grid(axis='x',color='#dee6e5')
for i in range(0,9,3):
    group=rows[i:i+3]
    b.plot([r['trial'] for r in group],[r['ms']/1000 for r in group],color='#91a3a1',lw=2)
    for r in group:
        x,y=r['trial'],r['ms']/1000
        b.scatter(x,y,color=colors[r['effort']],s=75,zorder=3)
        b.text(x,y+.55,f'{y:.2f}',ha='center',fontsize=9)
b.set(xticks=range(1,10),ylim=(5,15),xlim=(.5,9.5))
b.grid(axis='y',color='#dee6e5')
for x in (3.5,6.5): b.axvline(x,color='#c6cfcd',ls=':')
fig.text(.055,.04,'Each setting matched all 15 repeated action labels. Run position and effort were not fully balanced.',fontsize=11)
fig.savefig(root/'astra-timing.png',dpi=150)
