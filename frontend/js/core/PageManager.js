
export class PageDomManager{

    constructor(){
      this.pagesDomMap = new Map();   
    }

    addPageDom(pageDomId,pageDom){
        this.pagesDomMap.set(pageDomId, pageDom);
        
    }

    showPageDom(pageDomId){
        for(const dom of this.pagesDomMap){
            const domId = dom[0]
            const domElement = dom[1]
            if(domId===pageDomId){
                domElement.hidden = false;
            }
            else {
                domElement.hidden = true;
            }

        
        }
    }


}