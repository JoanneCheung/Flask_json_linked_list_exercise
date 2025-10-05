/** Node: node for a singly linked list using ES6 classes. */
/** SUMMARY: Method => Purpose*/
/** _get(idx) => Get node at index*/
/** push(val) => Add to end*/
/** unshift(val) => Add to start*/
/** pop() => Remove from end*/
/** shift() => Remove from start*/
/** getAt(idx) => Get value at index*/
/** setAt(idx, val) => Update value*/
/** insertAt(idx, val) => Insert at position*/
/** removeAt(idx) => Remove at position*/
/** average() => Compute average of values*/


class Node {
  constructor(val) {
    this.val = val;  // the value stored in this node
    this.next = null;  // reference to the next node in the list
  }
}

/** Node isntance represents one piece of the list.  This is an example */
// let node1 = new Node(5);
// let node2 = new Node(10);
// node1.next = node2; // node1 → node2


/** LinkedList: chained together nodes. This is the container that holds and manages the chain of nodes. */
//*Example let list = new LinkedList([1, 2, 3]); head -> [1] -> [2] -> [3] -> null. Tails point to [3]*//


class LinkedList {
  constructor(vals = []) {
    this.head = null; //first node in the list
    this.tail = null; //last node in the list
    this.length = 0; //total number of nodes

    for (let val of vals) this.push(val); //initialize with values if given
  }

  /** _get(idx): retrieve node at idx. */
  /** This helper method traverses the list and returns the node (not just the value) at the given index. */
  /** list._get(1) //returns the node containing val=2 */

  _get(idx) {
    let cur = this.head;
    let count = 0;

    while (cur !== null && count != idx) {
      count += 1;
      cur = cur.next;
    }

    return cur;
  }

  /** push(val): adds a node / new value to end of list. */
  /** list.push(10); adds [10] at the tail. */

  push(val) {
    let newNode = new Node(val);

    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.length += 1;
  }

  /** unshift(val): adds a node / new value to the start of list. */
  /** list.unshift(5) makes [5] the new head*/

  unshift(val) {
    let newNode = new Node(val);

    if (this.head === null) {
      this.head = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }

    if (this.length === 0) this.tail = this.head;

    this.length += 1;
  }

  /** pop(): return & remove last item. */
  /** These remove elements at the end and start, respectively, by calling a shared helper: */  

  pop() {
    return this.removeAt(this.length - 1);
  }

  /** shift(): return & remove first item. */

  shift() {
    return this.removeAt(0);
  }

  /** getAt(idx): get val at idx. */
  /** getAt: get the value at a given position. check for invalid indices and use _get(idx)*/

  getAt(idx) {
    if (idx >= this.length || idx < 0) {
      throw new Error("Invalid index.");
    }

    return this._get(idx).val;
  }

  /** setAt(idx, val): set val at idx to val */
  /** setAt: update the value at a given position. check for invalid indices and use _get(idx) */

  setAt(idx, val) {
    if (idx >= this.length || idx < 0) {
      throw new Error("Invalid index.");
    }

    let cur = this._get(idx);
    cur.val = val;
  }

  /** insertAt(idx, val): add node w/val before idx. */
  /** Insert a new node before index idx. */
  /** List: [1] → [2] → [3] insertAt(1, 5) → [1] → [5] → [2] → [3]*/ 

  insertAt(idx, val) {
    if (idx > this.length || idx < 0) {
      throw new Error("Invalid index.");
    }

    if (idx === 0) return this.unshift(val);
    if (idx === this.length) return this.push(val);

    // get the one before it
    let prev = this._get(idx - 1);

    let newNode = new Node(val);
    newNode.next = prev.next;
    prev.next = newNode;

    this.length += 1;
  }

  /** removeAt(idx): return & remove item at idx, */
  /** Removes and returns the value at position idx.  It handles removing the head, tail and also from the middle  */
  /** removeAt(0) //removes head */
  /** removeAt(list.length -1) //remvoes tail */

  removeAt(idx) {
    if (idx >= this.length || idx < 0) {
      throw new Error("Invalid index.");
    }

    // special case: remove first item

    if (idx === 0) {
      let val = this.head.val;
      this.head = this.head.next;
      this.length -= 1;
      if (this.length < 2) this.tail = this.head;
      return val;
    }

    let prev = this._get(idx - 1);

    // special case: remove tail

    if (idx === this.length - 1) {
      let val = prev.next.val;
      prev.next = null;
      this.tail = prev;
      this.length -= 1;
      return val;
    }

    // normal case: remove in middle

    let val = prev.next.val;
    prev.next = prev.next.next;
    this.length -= 1;
    return val;
  }


  /**computes the average of all values in the list */
  average() {
    if (this.length === 0) return 0;

    let total = 0;
    let current = this.head;

    while (current) {
      total += current.val;
      current = current.next;
    }

    return total / this.length;
  }
}

module.exports = LinkedList;
