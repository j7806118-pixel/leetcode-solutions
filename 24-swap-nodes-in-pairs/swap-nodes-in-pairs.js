function swapPairs(head){
    let dummy = new ListNode(0);
    dummy.next = head;
    let prev = dummy;

    while(prev.next !== null && prev.next.next !==null){
        const first = prev.next;
        const second = first.next;

        prev.next = second;
        first.next = second.next;
        second.next = first;

        prev = first;
    }
    return dummy.next;
}